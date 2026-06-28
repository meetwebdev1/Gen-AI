import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
});

// Add JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("authToken");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Generate Interview Report
export const generateInterviewReport = async (
    jobDescription,
    selfDescription,
    resumeFile
) => {
    const formData = new FormData();

    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    formData.append("resume", resumeFile);

    const response = await api.post("/api/interview", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

// Get Interview Report by ID
export const getInterviewReportById = async (interviewId) => {
    const response = await api.get(`/api/interview/${interviewId}`);
    return response.data;
};

// Get All Interview Reports
export const getAllInterviewReports = async () => {
    const response = await api.get("/api/interview");
    return response.data;
};
export default api;
