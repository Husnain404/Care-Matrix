import Patient from "../models/patient.model.js";
import { generateRegistrationNumber } from "../utils/generateRegistrationNumber.js";
import mongoose from "mongoose";

export const createPatient = async (req, res) => {
    try {
        const { name, age, gender, contact , address} = req.body;
 
    if (!name || !age || !gender || !contact ) {
        return res.status(400).json({ 
            success: false, 
            message: "All fields are required" 
        });
    }
    // Generate a sequential registration number by calling the utility function
     const registrationNumber = await generateRegistrationNumber();
     const patientData = {
        name,
        age,
        gender,
        contact,
        address,
        registrationNumber,
      };
       // Create a new patient document using Mongoose
      const patient = new Patient(patientData);
      // Save the document to MongoDB
      const newPatient = await patient.save();

        res.status(201).json({
             success: true ,
             message: "Patient registered successfully",
             data: newPatient
            });
    
    } catch (error) {
        console.log("erroe in create patient ",error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
// Get a single patient by regnum
export const getPatientByRegNumber = async (req, res) => {
    try {
      const patient = await Patient.findOne({ registrationNumber: req.params.registrationNumber });
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
      res.status(200).json(patient);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
// Get all patients
export const getAllPatients = async (req, res) => {
    try {
      // Get query parameters
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const search = req.query.search || '';
      const sortField = req.query.sortField || 'createdAt';
      const sortOrder = parseInt(req.query.sortOrder) || -1; // -1 for descending, 1 for ascending
  
      // Calculate skip value for pagination
      const skip = (page - 1) * limit;
  
      // Create search query
      const searchQuery = search ? {
        $or: [
          { registrationNumber: { $regex: search, $options: 'i' } },
          { name: { $regex: search, $options: 'i' } }
        ]
      } : {};
  
      // Get total count for pagination
      const total = await Patient.countDocuments(searchQuery);
  
      // Get paginated and sorted results
      const patients = await Patient.find(searchQuery)
        .sort({ [sortField]: sortOrder })
        .skip(skip)
        .limit(limit);
  
      res.status(200).json({
        success: true,
        data: patients,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalPatients: total
        }
      });
    } catch (error) {
      console.error("Error fetching patients:", error);
      
      res.status(500).json({ 
        success: false,
        message: error.message 
      });
    }
  };

// Get a single patient by ID
export const getPatientById = async (req, res) => {
    const {id} = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) 
        {return res.status(404).send(`No patient with id: ${id}`);} 
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) return res.status(404).json({ message: 'Patient not found' });
        res.status(200).json(patient);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a patient by ID
export const updatePatient = async (req, res) => {
    const {id} = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) 
        {return res.status(404).send(`No patient with id: ${id}`);}
    try {
        const updatedPatient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedPatient) return res.status(404).json({ message: 'Patient not found' });
        res.status(200).json(updatedPatient);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// Delete a patient by ID
export const deletePatient = async (req, res) => {
    const {id} = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) 
        {return res.status(404).send(`No patient with id: ${id}`);}
    try {
        const deletedPatient = await Patient.findByIdAndDelete(req.params.id);
        if (!deletedPatient) return res.status(404).json({ message: 'Patient not found' });
        res.status(200).json({ message: 'Patient deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};