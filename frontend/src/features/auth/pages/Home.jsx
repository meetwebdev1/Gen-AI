import React, { useState, useRef } from "react";
import useInterview from "../Hooks/useInterview";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { generateReport, loading } = useInterview();

  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");

  const resumeFileRef = useRef(null);
  const navigate = useNavigate();

  const handleGenerateReport = async () => {
    try {
      const resumeFile = resumeFileRef.current?.files?.[0];

      const report = await generateReport(
        jobDescription,
        selfDescription,
        resumeFile
      );

      if (report?._id || report?.id) {
        navigate(`/interview/${report._id || report.id}`);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="home">
      <div className="container">
        <h1>
          Create Your Custom <span>Interview Plan</span>
        </h1>

        <p className="subtitle">
          Let our AI analyze the job requirements and your unique profile to
          build a winning strategy.
        </p>

        <div className="card">
          <div className="left">
            <div className="section-title">
              <h3>🎯 Target Job Description</h3>
              <span>REQUIRED</span>
            </div>

            <textarea
              placeholder={`Paste the full job description here...
e.g. "Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design..."`}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />

            <div className="char-count">
              {jobDescription.length} / 5000 chars
            </div>
          </div>

          <div className="right">
            <div className="section-title">
              <h3>👤 Your Profile</h3>
            </div>

            <label className="upload-label">
              Upload Resume
              <span>BEST RESULTS</span>
            </label>

            <div className="upload-box">
              <div className="upload-icon">☁</div>
              <p>Click to upload or drag & drop</p>
              <small>PDF or DOCX (Max 5MB)</small>
              <input ref={resumeFileRef} type="file" />
            </div>

            <div className="divider">
              <span>OR</span>
            </div>

            <label className="desc-label">
              Quick Self-Description
            </label>

            <textarea
              className="small-textarea"
              placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
              value={selfDescription}
              onChange={(e) => setSelfDescription(e.target.value)}
            />

            <div className="info-box">
              Either a Resume or a Self Description is required to generate a
              personalized plan.
            </div>
          </div>
        </div>

        <div className="bottom-bar">
          <p>AI-Powered Strategy Generation • Approx 30s</p>

          <button onClick={handleGenerateReport}>
            ✨ Generate My Interview Strategy
          </button>
        </div>

        <div className="footer">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Help Center</span>
        </div>
      </div>
    </div>
  );
}