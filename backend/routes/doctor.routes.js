import express from "express";
import {
  addDoctor,
  updateDoctor,
  getAllDoctors,
  updateDoctorByDoctorId,
  getDoctorByDoctorId,
  deleteDoctorByDoctorId,
  getDoctorById,
} from "../controllers/doctor.controller.js";
const router = express.Router();

// Create doctor
router.post("/doctors", addDoctor);

// Read doctors
router.get("/doctors", getAllDoctors);
router.get("/doctors/:doctorId", getDoctorByDoctorId);

// Update doctor by doctorId
router.put("/doctors/:doctorId", updateDoctorByDoctorId);

// Delete doctor by doctorId
router.delete("/doctors/:doctorId", deleteDoctorByDoctorId);
// update by mongo id
router.put("/doctors/:Id", updateDoctor);

router.get("/doctors/:Id", getDoctorById);

export default router;
