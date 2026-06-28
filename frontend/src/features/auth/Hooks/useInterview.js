import {
    generateInterviewReport,
    getInterviewReportById,
} from "../services/interview.api.js";

import { useContext } from "react";
import { InterviewContext } from "../interview.context.jsx";

export const useInterview = () => {
    const context = useContext(InterviewContext);

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const {
        loading,
        setLoading,
        report,
        setReport,
        reports
    } = context;

    const generateReport = async (jobDescription, selfDescription, resumeFile) => {
        setLoading(true);

        const token = localStorage.getItem("authToken");
        if (!token) {
            throw new Error("Please log in before generating an interview report.");
        }

        try {
            const data = await generateInterviewReport(
                jobDescription,
                selfDescription,
                resumeFile
            );

            const reportPayload = data?.interviewReport || data;
            setReport(reportPayload);
            return reportPayload;

        } catch (error) {
            console.error("Error generating interview report:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };


    const fetchReportById = async (interviewId) => {
        setLoading(true);

        try {
            const data = await getInterviewReportById(interviewId);
            const reportPayload = data?.interviewReport || data;
            setReport(reportPayload);
            return reportPayload;

        } catch (error) {
            console.error("Error fetching interview report:", error);
            setReport(null);
            throw error;

        } finally {
            setLoading(false);
        }
    };

    return {
        generateReport,
        getReportById: fetchReportById,
        loading,
        report,
        reports
    };
};

export default useInterview;