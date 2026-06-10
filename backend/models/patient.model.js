import mongoose from "mongoose";

const patientSchema = mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  registrationNumber: { 
    type: String, 
    required: true,
     unique: true 
    },
  age: {
     type: Number,
      required: true,
       min :1 
      },
  gender: { type: String,
     enum: ["Male", "Female", "Other"], 
     required: true },
  contact: { 
    type: String,
     required: true 
    },
  createdAt: { 
    type: Date,
    default: Date.now
   },
  address: { 
    type: String, 
    required: false
   },
  
}, {
   timestamps: true }); 
const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
