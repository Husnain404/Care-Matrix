import OPDVisit from '../models/opd.model.js';
import Patient from '../models/patient.model.js';
import Doctor from '../models/doctor.model.js';

export const createOPDVisit = async (req, res) => {
  try {
    const { patientId, doctorId, remarks } = req.body;

    if (!patientId || !doctorId) {
      return res.status(400).json({ message: 'Patient and Doctor are required.' });
    }

    const [patientExists, doctorExists] = await Promise.all([
      Patient.findById(patientId),
      Doctor.findById(doctorId)
    ]);

    if (!patientExists || !doctorExists) {
      return res.status(404).json({ message: 'Patient or Doctor not found.' });
    }

    const lastVisit = await OPDVisit.findOne().sort({ counter: -1 }).select('counter');
    const newCounter = lastVisit?.counter ? lastVisit.counter + 1 : 1;

    const newVisit = new OPDVisit({
      patient: patientId,
      doctor: doctorId,
      remarks,
      counter: newCounter
    });

    const savedVisit = await newVisit.save();
    res.status(201).json(savedVisit);

  } catch (error) {
    console.error('Error creating OPD visit:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getAllOPDVisits = async (req, res) => {
  try {
    // 1. Parse query params (with defaults)
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const search = req.query.search?.trim() || "";
    const sortField = req.query.sortField || 'createdAt';
    const sortOrder = parseInt(req.query.sortOrder) || -1;
    const date = req.query.date ? new Date(req.query.date) : null;
    const startDate = req.query.startDate ? new Date(req.query.startDate) : null;
    const endDate = req.query.endDate ? new Date(req.query.endDate) : null;
    
    const skip = (page - 1) * limit;

    // 2. Build a filter object
    let filter = {};
    
    // Date filtering - handles both single date and date range
    if (date) {
      // For single date search
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      
      filter.visitDate = {
        $gte: startOfDay,
        $lte: endOfDay
      };
    } else if (startDate || endDate) {
      // For date range search
      filter.visitDate = {};
      if (startDate) filter.visitDate.$gte = startDate;
      if (endDate) {
        const endOfDay = new Date(endDate);
        endOfDay.setHours(23, 59, 59, 999);
        filter.visitDate.$lte = endOfDay;
      }
    }

    // Search filtering
    if (search) {
      // Find matching patients by registration number or name
      const matchingPatients = await Patient.find({
        $or: [
          { registrationNumber: { $regex: search, $options: "i" } },
          { name: { $regex: search, $options: "i" } }
        ]
      }).select("_id");

      const patientIds = matchingPatients.map(p => p._id);
      
      // Also search for matching doctors
      const matchingDoctors = await Doctor.find({
        d_name: { $regex: search, $options: "i" }
      }).select("_id");
      
      const doctorIds = matchingDoctors.map(d => d._id);

      filter.$or = [
        { patient: { $in: patientIds } },
        { doctor: { $in: doctorIds } },
        { counter: isNaN(search) ? null : parseInt(search) }
      ].filter(Boolean); // Remove null/undefined conditions
    }

    // 3. Count total documents for pagination metadata
    const totalRecords = await OPDVisit.countDocuments(filter);

    // 4. Determine sort order
    const sortCriteria = {};
    sortCriteria[sortField] = sortOrder;

    // 5. Fetch the paginated & filtered OPD visits
    const visits = await OPDVisit.find(filter)
      .populate({
        path: 'patient',
        select: 'name registrationNumber gender age contact address'
      })
      .populate({
        path: 'doctor',
        select: 'd_name specialization'
      })
      .sort(sortCriteria)
      .skip(skip)
      .limit(limit);

    // 6. Return JSON with pagination info
    res.status(200).json({
      success: true,
      page,
      totalPages: Math.ceil(totalRecords / limit),
      totalRecords,
      data: visits
    });
  } catch (error) {
    console.error('Error fetching OPD visits:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

export const deleteOPDVisitById = async (req, res) => {
  try {
    const { id } = req.params;

    const visit = await OPDVisit.findById(id);

    if (!visit) {
      return res.status(404).json({ message: 'OPD Visit not found' });
    }

    await OPDVisit.findByIdAndDelete(id);

    res.status(200).json({ message: 'OPD Visit deleted successfully' });

  } catch (error) {
    console.error('Error deleting OPD visit:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


export const getOPDVisitsByRegistrationNumber = async (req, res) => {
  try {
    const { registrationNumber } = req.params;

    const patient = await Patient.findOne({ registrationNumber });

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const visits = await OPDVisit.find({ patient: patient._id })
      .populate('patient', 'name registrationNumber gender age contact address')
      .populate('doctor', 'd_name specialization')
      .sort({ createdAt: -1 });

    res.status(200).json(visits);
  } catch (error) {
    console.error('Error fetching OPD visits by registration number:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
