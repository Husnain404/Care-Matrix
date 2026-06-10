import LabTest from "../models/labtest.model.js";
import { generateLabNumber } from "../utils/generateLabNumber.js";
import test from "../models/test.model.js";
import Patient from "../models/patient.model.js";
import Doctor from "../models/doctor.model.js";

export const createLabTest = async (req, res) => {
  try {
    const { patientId, doctorId, testIds } = req.body;

    // Validate required fields
    if (!patientId || !Array.isArray(testIds) || testIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Patient ID and test ID array are required"
      });
    }

    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found with provided registration number"
      });
    }

    // Find tests by their names
    const testRecords = await test.find({_id: { $in: testIds } });
    if (testRecords.length !== testIds.length) {
      const foundTestIds = testRecords.map(t => t._id.toString());
      const missingTests = testIds.filter(id => !foundTestIds.includes(id.toString()));
      return res.status(404).json({
        success: false,
        message: `Tests not found with IDs: ${missingTests.join(", ")}`
      });
    }

    // Find doctor by doctorId if provided
    let doctor = null;
    if (doctorId) {
      doctor = await Doctor.findById(doctorId);
      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: "Doctor not found with provided ID"
        });
      }
    }

    // Generate lab number
    const labNumber = await generateLabNumber();
    console.log(labNumber)

    // Create test reports array with test references
    const testReports = testRecords.map(test => ({
      test: test._id,
      result: null
    }));

    // Create and save new lab test order
    const newLabTest = new LabTest({
      labNumber,
      patient: patient._id,
      doctor: doctor?._id,
      tests_reports: testReports,
      status: "Pending"
    });

    await newLabTest.save();

    // Populate references for response
    const populatedLabTest = await LabTest.findById(newLabTest._id)
      .populate("patient doctor tests_reports.test");

    res.status(201).json({
      success: true,
      data: populatedLabTest,
      message: "Lab test order created successfully"
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: "Server Error", 
      error: error.message 
    });
  }
};

export const updateLabTest = async (req, res) => {
  try {
    const { labTestId } = req.params;
    const { testIds} = req.body;
    if (!Array.isArray(testIds) || testIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "testIds array is required"
      });
    }
    // Find lab test order
    const labTest = await LabTest.findById(labTestId);
    if (!labTest) {
      return res.status(404).json({ 
        success: false, 
        message: "Lab test order not found" 
      });
    }

    // Find new tests by names
    const newTests = await test.find({ _id: { $in: testIds } });
    if (newTests.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No valid tests found with provided names"
      });
    }

      const newTestIds = newTests.map(test => test._id.toString());
    
    labTest.tests_reports = labTest.tests_reports.filter(report =>
      newTestIds.includes(report.test.toString())
    );

    newTestIds.forEach(testId => {
      const exists = labTest.tests_reports.find(report => report.test.toString() === testId);
      if (!exists) {
        labTest.tests_reports.push({ test: testId, result: null });
      }
    });

    await labTest.save();

    // Get updated document with populated references
    const updatedLabTest = await LabTest.findById(labTest._id)
      .populate("patient doctor tests_reports.test");

    res.status(200).json({
      success: true,
      data: updatedLabTest,
      message: "Lab test order updated successfully"
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

export const deleteLabTestByLabNumber = async (req, res) => {
  try {
    const { labNumber } = req.params;
    
    const deletedOrder = await LabTest.findOneAndDelete({ labNumber });
    if (!deletedOrder) {
      return res.status(404).json({ 
        success: false, 
        message: "Lab test order not found" 
      });
    }

    res.status(200).json({
      success: true,
      message: "Lab test order deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};
// get by labNumber (unchanged from your original)
export const getLabTestByNumber = async (req, res) => {
  try {
    const labTest = await LabTest.findOne({ labNumber: req.params.labNumber })
      .populate("patient")
      .populate("doctor")
      .populate("tests_reports.test")

    if (!labTest) {
      return res.status(404).json({ success: false, message: "Lab test not found" });
    }

    res.json({ success: true, data: labTest });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Update test results (unchanged from your original)
export const updateTestResults = async (req, res) => {
  try {
    const { labNumber } = req.params;
    const { results } = req.body;

    const labTest = await LabTest.findOne({ labNumber })
      .populate({
        path: 'tests_reports.test',
        populate: {
          path: 'fields',
        },
      });

    if (!labTest) {
      return res.status(404).json({ 
        success: false, 
        message: "Lab test not found" 
      });
    }

    let allTestsCompleted = true;
    for (const report of labTest.tests_reports) {
      const testId = report.test._id.toString();
    
      if (results[testId]) {
        // For each field in the result object for this test
        for (const fieldId in results[testId]) {
          const existingFieldResult = report.results.find(
            (r) => r.fieldId.toString() === fieldId
          );
    
          if (existingFieldResult) {
            // Update existing value
            existingFieldResult.value = results[testId][fieldId];
          } else {
            // Push new result entry if it doesn't exist yet
            report.results.push({
              fieldId,
              value: results[testId][fieldId],
            });
          }
        }
      }
    
      const hasUnfilledResults = report.test.fields.some((field) => {
        const match = report.results.find(
          (r) => r.fieldId.toString() === field._id.toString()
        );
        return !match || match.value === null || match.value === "";
      });
    
      if (hasUnfilledResults) allTestsCompleted = false;
    }
  

    labTest.status = allTestsCompleted ? "Completed" : "Pending";
    await labTest.save();

    res.status(200).json({ 
      success: true, 
      data: labTest,
      message: "Test results updated successfully" 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};


// Get pending lab tests (unchanged from your original)
export const getPendingLabTests = async (req, res) => {
  try {
    const tests = await LabTest.find({ status: "Pending" })
      .populate('patient doctor');
    res.status(200).json({ success: true, data: tests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const getLabTestById = async (req, res) => {
  try {
    const { labTestId } = req.params;
    const labTest = await LabTest.findById(labTestId)
      .populate("patient doctor tests_reports.test");
    if (!labTest) {
      return res.status(404).json({ success: false, message: "Not found" });
    }
    res.status(200).json({ success: true, data: labTest });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getAllLabTests = async (req, res) => {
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
      
      filter.createdAt = {
        $gte: startOfDay,
        $lte: endOfDay
      };
    } else if (startDate || endDate) {
      // For date range search
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = startDate;
      if (endDate) filter.createdAt.$lte = endDate;
    }

    // Search filtering
    if (search) {
      // Find matching patients by registration number or name
      const matchingPatients = await Patient.find({
        $or: [
          { registrationNumber: { $regex: search, $options: "i" } },
          { 
            $expr: {
              $regexMatch: {
                input: { $concat: ["$firstName", " ", "$lastName"] },
                regex: search,
                options: "i"
              }
            }
          }
        ]
      }).select("_id");

      const patientIds = matchingPatients.map(p => p._id);
      filter.patient = { $in: patientIds };
    }

    // 3. Count total documents for pagination metadata
    const totalRecords = await LabTest.countDocuments(filter);

    // 4. Determine sort order
    const sortCriteria = {};
    sortCriteria[sortField] = sortOrder;

    // 5. Fetch the paginated & filtered lab tests
    const labTests = await LabTest.find(filter)
      .populate({
        path: 'patient',
        select: 'name age gender  registrationNumber'
      })
      .populate({
        path: 'doctor',
        select: 'd_name specialization d_phone email'
      })
      .populate({
        path: 'tests_reports.test',
        select: 't_name'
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
      data: labTests
    });
  } catch (error) {
    console.error("Error in getAllLabTests:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching lab tests",
      error: error.message
    });
  }
};



export const getLabTestsByPatientRegistration = async (req, res) => {
  try {
    const reg = req.params.regNumber.trim();
    const patient = await Patient.findOne({ registrationNumber: reg });
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: `No patient found with registration number ${reg}`
      });
    }

    const tests = await LabTest
      .find({ patient: patient._id })
      .populate("patient doctor tests_reports.test")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: tests
    });
  } catch (error) {
    console.error("Error in getLabTestsByPatientRegistration:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};



