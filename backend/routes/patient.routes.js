import express from "express"; 
import { getAllPatients,getPatientByRegNumber, getPatientById, createPatient, updatePatient, deletePatient } from "../controllers/patient.controller.js";
const router = express.Router();

// Create a new patient
router.post('/', createPatient);

//Get all patients
router.get('/', getAllPatients);

//Get a single patient by ID
router.get('/:id', getPatientById);

// Update a patient by ID
 router.put('/:id', updatePatient);

 //Get a single patient by reg
 router.get('/reg/:registrationNumber', getPatientByRegNumber);

// Delete a patient by ID
router.delete('/:id', deletePatient);

export default router;
