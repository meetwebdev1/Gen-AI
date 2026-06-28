import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import upload from "../middleware/file.middleware.js";
import {
  interviewReportController,
  getInterviewReportById,
  getAllInterviewReports,
} from "../controllers/interview.controller.js";

const router = express.Router();

// CREATE INTERVIEW REPORT
router.post("/", authMiddleware, upload.single("resume"), interviewReportController);

// GENERATE PDF (must be before /:interviewId to avoid "resume" matching as an ID)


// GET ALL REPORTS
router.get("/", authMiddleware, getAllInterviewReports);

// GET SINGLE REPORT
router.get("/:interviewId", authMiddleware, getInterviewReportById);

export default router;
   