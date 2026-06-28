import { useState,useEffect } from "react";
import { useInterview } from "../Hooks/useInterview";


export default function Interview() {
  const [activeTab, setActiveTab] = useState("technical");
  const [openIndex, setOpenIndex] = useState(null);

  const { report, loading, } = useInterview();

  

  if (loading) {
    return (
      <div className="interview-page">
        <h2>Generating Interview Report...</h2>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="interview-page">
        <h2>No report available</h2>
      </div>
    );
  }

  const technicalQuestions = report.technicalskills || [];

const behavioralQuestions = report.behavioralskills || [];

const roadmap = report.preparationplan || [];

const skillGaps = report.skillgaps || [];

const matchScore = report.matchscore || 0;

  return (
    <div className="interview-page">
      <div className="interview-layout">

        {/* Sidebar */}
        <aside className="sidebar">
          <h4>SECTIONS</h4>

          <button
            className={activeTab === "technical" ? "active" : ""}
            onClick={() => {
              setActiveTab("technical");
              setOpenIndex(null);
            }}
          >
            Technical Questions
          </button>

          <button
            className={activeTab === "behavioral" ? "active" : ""}
            onClick={() => {
              setActiveTab("behavioral");
              setOpenIndex(null);
            }}
          >
            Behavioral Questions
          </button>

          <button
            className={activeTab === "roadmap" ? "active" : ""}
            onClick={() => {
              setActiveTab("roadmap");
              setOpenIndex(null);
            }}
          >
            Road Map
          </button>
        </aside>

        {/* Main */}
        <main className="content">

          {/* Technical */}
          {activeTab === "technical" && (
            <>
              <h2>Technical Questions</h2>

              {technicalQuestions.length === 0 ? (
                <p>No technical questions available.</p>
              ) : (
                technicalQuestions.map((item, index) => (
                  <div className="card" key={index}>
                    <div
                      className="card-header"
                      onClick={() =>
                        setOpenIndex(openIndex === index ? null : index)
                      }
                    >
                      <span className="number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3>{item.question}</h3>
                    </div>

                    {openIndex === index && (
                      <div className="card-body">

                        {item.intention && (
                          <>
                            <div className="badge purple">
                              INTENTION
                            </div>
                            <p>{item.intention}</p>
                          </>
                        )}

                        <div className="badge green">
                          MODEL ANSWER
                        </div>

                        <p>{item.answer}</p>

                      </div>
                    )}
                  </div>
                ))
              )}
            </>
          )}

          {/* Behavioral */}
          {activeTab === "behavioral" && (
            <>
              <h2>Behavioral Questions</h2>

              {behavioralQuestions.length === 0 ? (
                <p>No behavioral questions available.</p>
              ) : (
                behavioralQuestions.map((item, index) => (
                  <div className="card" key={index}>
                    <div
                      className="card-header"
                      onClick={() =>
                        setOpenIndex(openIndex === index ? null : index)
                      }
                    >
                      <span className="number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3>{item.question}</h3>
                    </div>

                    {openIndex === index && (
                      <div className="card-body">

                        {item.intention && (
                          <>
                            <div className="badge purple">
                              INTENTION
                            </div>
                            <p>{item.intention}</p>
                          </>
                        )}

                        <div className="badge green">
                          SAMPLE ANSWER
                        </div>

                        <p>{item.answer}</p>

                      </div>
                    )}
                  </div>
                ))
              )}
            </>
          )}

          {/* Roadmap */}
          {activeTab === "roadmap" && (
            <>
              <h2>Preparation Road Map</h2>

              {roadmap.length === 0 ? (
                <p>No roadmap available.</p>
              ) : (
                <div className="roadmap">
                  {roadmap.map((item, index) => (
                    <div className="roadmap-card" key={index}>
                      <h3>
                        Day {item.day} - {item.focus}
                      </h3>

                      <ul>
                        {(item.tasks || []).map((task, i) => (
                          <li key={i}>{task}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

        </main>

        {/* Score */}
        <aside className="score-panel">
          <h4>MATCH SCORE</h4>

          <div className="score-circle">
            <span>{matchScore}%</span>
          </div>

          <p className="match">
            {matchScore >= 80
              ? "Strong match for this role"
              : matchScore >= 60
              ? "Moderate match for this role"
              : "Needs improvement for this role"}
          </p>

          <h4>SKILL GAPS</h4>

          {skillGaps.length === 0 ? (
            <p>No major skill gaps detected.</p>
          ) : (
            skillGaps.map((skill, index) => (
              <div className="skill" key={index}>
                {skill}
              </div>
            ))
          )}
        </aside>

      </div>
    </div>
  );
} 