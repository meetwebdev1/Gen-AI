
import pdfParse from "pdf-parse/lib/pdf-parse.js";
import {
  generateInterviewReport,

} from "../services/ai.service.js";
import InterviewReportModel from "../models/interviewReport.model.js";

async function interviewReportController(req, res) {
  try {
    const resumeFile = req.file;
    const { jobDescription = "", selfDescription = "" } = req.body;
    const trimmedSelfDescription = selfDescription?.trim() || "";

    if (!resumeFile && !trimmedSelfDescription) {
      return res.status(400).json({
        message: "Resume file or self description is required",
      });
    }

    let resumeText = "";

    if (resumeFile) {
      const resumeContent = await pdfParse(resumeFile.buffer);
      resumeText = resumeContent.text;
    }

   const interviewReportByAi = await generateInterviewReport(
  resumeText || trimmedSelfDescription,
  jobDescription,
  trimmedSelfDescription
);
console.log("AI Report:", interviewReportByAi)

    const interviewReport = await InterviewReportModel.create({
  user: req.user.id,
  resume: resumeText,
  jobdescription: jobDescription,
  selfdescription: trimmedSelfDescription,
  title: interviewReportByAi.title,
  matchscore: interviewReportByAi.matchscore,
  technicalskills: interviewReportByAi.technicalSkills,
  behavioralskills: interviewReportByAi.behavioralSkills,
  skillgaps: interviewReportByAi.skillGaps,
  preparationplan: interviewReportByAi.preparationPlan,
});
    res.status(201).json({
      message: "Interview report generated successfully",
      interviewReport,
      interviewReportByAi,
    })
  } catch (error) {
    console.error("Interview Report Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }    
}

async function getInterviewReportById(req, res) {
  try {
    const { interviewId } = req.params;

    const interviewReport = await InterviewReportModel.findOne({
      _id: interviewId,
      user: req.user.id,
    });

    if (!interviewReport) {
      return res.status(404).json({
        message: "Interview report not found",
      });
    }

    res.status(200).json({
      message: "Interview report retrieved successfully",
      interviewReport,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
}

async function getAllInterviewReports(req, res) {
  try {
    const interviewReports = await InterviewReportModel.find({
      user: req.user.id,
    })
      .select(
        "-resume -selfdescription -jobdescription -__v -technicalskills -behavioralskills -skillgaps -preparationplan"
      )
      .sort({ createdAt: -1 });

    if (!interviewReports.length) {
      return res.status(404).json({
        message: "No interview reports found",
      });
    }

    res.status(200).json({
      message: "All interview reports retrieved successfully",
      interviewReports,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
}

export {
  interviewReportController,
  getInterviewReportById,
  getAllInterviewReports,
 
};
