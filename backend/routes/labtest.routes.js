import express from "express";
import {
  createLabTest,
  updateLabTest,
  deleteLabTestByLabNumber,
  updateTestResults,
  getPendingLabTests,
  getAllLabTests,
  getLabTestByNumber,
  getLabTestById,
  getLabTestsByPatientRegistration,
} from "../controllers/labTest.controller.js";

const router = express.Router();

router.post("/create", createLabTest);
router.put("/:labTestId", updateLabTest);
router.delete("/:labNumber", deleteLabTestByLabNumber);
router.put("/:labNumber/results", updateTestResults);
router.get("/pending", getPendingLabTests);
router.get("/:labNumber", getLabTestByNumber);
router.get("/", getAllLabTests);
router.get("/labtest/:id", getLabTestById);
router.get("/registration/:regNumber", getLabTestsByPatientRegistration);

export default router;
