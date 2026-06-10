// controllers/test.controller.js
import Test from "../models/test.model.js";

// Create a new test
export const createTest = async (req, res) => {
  try {
    const { t_name, group, fields } = req.body;
      // Basic validation
      if (!t_name || !fields || !Array.isArray(fields) || fields.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Test name and at least one field are required"
        });
      }
        // Validate each field entry
    for (let field of fields) {
      if (!field.key || !field.unit || !field.rangeType) {
        return res.status(400).json({ message: "Each field must have key, unit, and rangeType" });
      }

      if (field.rangeType === "numeric") {
        if (!field.rangeMode || !["min-max", "upto", "from"].includes(field.rangeMode)) {
          return res.status(400).json({ message: "Invalid or missing rangeMode for numeric field" });
        }

        if (field.rangeMode === "min-max" && (field.min === undefined || field.max === undefined)) {
          return res.status(400).json({ message: "Min and Max are required for 'min-max' mode" });
        }
        if (field.rangeMode === "upto" && field.max === undefined) {
          return res.status(400).json({ message: "Max is required for 'upto' mode" });
        }
        if (field.rangeMode === "from" && field.min === undefined) {
          return res.status(400).json({ message: "Min is required for 'from' mode" });
        }
      }

      if (field.rangeType === "boolean" && !["Positive", "Negative", "Nill"].includes(field.normalValue)) {
        return res.status(400).json({ message: "normalValue is required and must be valid for boolean field" });
      }
    }

    const newTest = new Test({ t_name, group, fields });
    
    await newTest.save();

    res.status(201).json({ message: "Test created successfully", test: newTest });
  } catch (error) {
    res.status(500).json({ message: "Error creating test", error: error.message });
  }
};

// Get all tests
export const getAllTests = async (req, res) => {
  try {
    const tests = await Test.find().sort({ createdAt: -1 });
    res.status(200).json(tests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tests", error: error.message });
  }
};

// Get a single test by ID
export const getTestById = async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }
    res.status(200).json(test);
  } catch (error) {
    res.status(500).json({ message: "Error fetching test", error: error.message });
  }
};
// Delete a test by ID
export const deleteTest = async (req, res) => {
  try {
    const test = await Test.findByIdAndDelete(req.params.id);
    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }
    res.status(200).json({ message: "Test deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting test", error: error.message });
  }
};

