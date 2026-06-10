import mongoose from "mongoose";

const TestReportSchema = new mongoose.Schema({
  test: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "test",
    required: true,
  },
  results: [
    {
      value: {
        type: mongoose.Schema.Types.Mixed,
        default: null,
      },
      fieldId: {
        type: mongoose.Schema.Types.ObjectId, // reference to the field _id inside Test.fields
        required: true,
      },
    },
  ],
});


const LabTestSchema = new mongoose.Schema(
  {
    labNumber: {
      type: String,
      unique: true,
      required: true,
    },
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
    },
    tests_reports: [TestReportSchema],
    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending",
    },

  },
  {
    timestamps: true,
  }
);

const LabTest = mongoose.model("labtest", LabTestSchema);
export default LabTest;
