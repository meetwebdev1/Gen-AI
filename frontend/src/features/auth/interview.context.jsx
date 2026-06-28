import {createContext, useState, useEffect} from 'react';

export const InterviewContext = createContext();

export const InterviewProvider = ({children}) => {
    const [loading, setLoading] = useState(false);
    const [report, setReport] = useState(null);
    const [reports, setReports] = useState([]);

    // Load persisted report from localStorage on mount
    useEffect(() => {
        try {
            const raw = localStorage.getItem("interviewReport");
            if (raw) {
                setReport(JSON.parse(raw));
            }
        } catch (e) {
            console.warn("Failed to parse persisted interview report:", e);
        }
    }, []);

    // Persist report to localStorage whenever it changes
    useEffect(() => {
        try {
            if (report) {
                localStorage.setItem("interviewReport", JSON.stringify(report));
            } else {
                localStorage.removeItem("interviewReport");
            }
        } catch (e) {
            console.warn("Failed to persist interview report:", e);
        }
    }, [report]);

    return (
        <InterviewContext.Provider
            value={{loading, setLoading, report, setReport, reports, setReports}}
        >
            {children}
        </InterviewContext.Provider>
    );
}
