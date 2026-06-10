import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  name: { type: String, required: true, default: "doctorId" },
  count: { type: Number, default: 0 }
});

const Counter = mongoose.models.Counter || mongoose.model("Counter", counterSchema);

export const generateDoctorId = async () => {
  try {
    const counter = await Counter.findOneAndUpdate(
      { name: "doctorId" },
      { $inc: { count: 1 } },
      { new: true, upsert: true }
    );
    return `DOC${counter.count}`;
  } catch (error) {
    console.error("Error generating doctor ID:", error);
    throw error;
  }
};