import mongoose from "mongoose";
import { generateDoctorId } from "../utils/doctorIdGenerator.js";

const doctorSchema = new mongoose.Schema({
    doctorId: {
        type: String,
        unique: true
    },
    d_name: {
        type: String,
        required: true  
    },
    d_gender: {
        type: String,
        enum: ["Male", "Female", "Other"], 
        required: true
    },
    specialization: {
        type: String,
        required: true
    },
    d_phone: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
}, {
    timestamps: true
});


doctorSchema.pre("save", async function (next) {
    if (this.isNew) {
      try {
        this.doctorId = await generateDoctorId();
      } catch (error) {
        return next(error);
      }
    }
    next();
  });
  
const Doctor = mongoose.model('Doctor', doctorSchema);
export default  Doctor;
