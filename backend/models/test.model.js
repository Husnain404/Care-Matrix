import mongoose from "mongoose";

const FieldSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
  },
  unit: {
    type: String,
    required: true,
  },
  rangeType: {
    type: String,
    enum: ["numeric", "boolean"],
    required: true,
  },
  rangeMode: {
    type: String,
    enum: ["min-max", "upto", "from"], 
    required: function () {
      return this.rangeType === "numeric";
    },
  },
  min: {
    type: Number,
    required: function () {
      return this.rangeType === "numeric" && (this.rangeMode === "min-max" || this.rangeMode === "from");
    },
  },
  max: {
    type: Number,
    required: function () {
      return this.rangeType === "numeric" && (this.rangeMode === "min-max" || this.rangeMode === "upto");
    },
  },
  normalValue: {
    type: String,
    enum: ["Positive", "Negative", "Nill"],
    required: function () {
      return this.rangeType === "boolean";
    },
  },
});

const TestSchema = new mongoose.Schema(
  {
    t_name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
    },
    fields: [FieldSchema],
  },
  {
    timestamps: true,
  }
);

const Test = mongoose.model("test", TestSchema);
export default Test;
