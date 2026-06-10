import express from "express";
import { createTest,getAllTests,getTestById, deleteTest } from "../controllers/test.controller.js";

const router = express.Router();

// POST /api/tests - Create a new test
router.post("/", createTest);

// GET /api/tests - Get all tests
router.get("/", getAllTests);

// GET /api/tests/:id - Get single test by ID
router.get("/:id", getTestById);

// DELETE /api/tests/:id - Delete a test
router.delete("/:id", deleteTest);

export default router;