import express from "express";
import {
  createOPDVisit,
  getAllOPDVisits,
  deleteOPDVisitById,
   getOPDVisitsByRegistrationNumber
} from "../controllers/opd.controller.js";

const router = express.Router();

router.post("/", createOPDVisit);
router.get("/", getAllOPDVisits);
router.delete('/:id', deleteOPDVisitById);
router.get('/by-registration/:registrationNumber', getOPDVisitsByRegistrationNumber); 

export default router;
