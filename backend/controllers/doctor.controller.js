import Doctor from "../models/doctor.model.js";
import { generateDoctorId } from "../utils/doctorIdGenerator.js";

export const addDoctor = async (req, res) => {
    try {
        const { d_name, d_gender, specialization, d_phone, email } = req.body;

        if (!d_name || !d_gender || !specialization || !d_phone || !email) {
            return res.status(400).json({ 
                error: 'All fields are required.' 
            });
        }
        const existingDoctor = await Doctor.findOne({
            $or: [{ email }, { d_phone }],
          });
          if (existingDoctor) {
            return res.status(409).json({
              error: "Doctor with given email or phone already exists.",
            });
          }
        const doctor = new Doctor(req.body);
        await doctor.save();
        res.status(201).json({ message: 'Doctor added successfully', doctor });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const getDoctorByDoctorId = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ doctorId: req.params.doctorId });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const updateDoctorByDoctorId = async (req, res) => {
  try {
    const updatedDoctor = await Doctor.findOneAndUpdate(
      { doctorId: req.params.doctorId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedDoctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res
      .status(200)
      .json({ message: "Doctor updated successfully", doctor: updatedDoctor });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//  Delete doctor by doctorId
export const deleteDoctorByDoctorId = async (req, res) => {
  try {
    const deletedDoctor = await Doctor.findOneAndDelete({
      doctorId: req.params.doctorId,
    });
    if (!deletedDoctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.status(200).json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update doctor by MongoDB _id
export const updateDoctor = async (req, res) => {
  try {
    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedDoctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res
      .status(200)
      .json({ message: "Doctor updated successfully", doctor: updatedDoctor });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete doctor by MongoDB _id
export const deleteDoctor = async (req, res) => {
  try {
    const deletedDoctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!deletedDoctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.status(200).json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
