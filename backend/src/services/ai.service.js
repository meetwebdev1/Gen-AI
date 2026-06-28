import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const ai = process.env.GOOGLE_GENAI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY })
  : null;

const interviewReportSchema = z.object({
  matchscore: z.number().min(0).max(100),
 technicalSkills: z.array(
  z.object({
    question: z.string(),
    intention: z.string(),
    answer: z.string(),
  })
).length(10),
 behavioralSkills: z.array(
  z.object({
    question: z.string(),
    intention: z.string(),
    answer: z.string(),
  })
).length(10),
  skillGaps: z.array(
    z.object({
      skill: z.string(),
      severity: z.enum(["Low", "Medium", "High"]),
    })
  ),
 preparationPlan: z.array(
  z.object({
    day: z.number(),
    focus: z.string(),
    tasks: z.array(z.string()).min(3),
  })
).min(7).max(30),
  title: z.string().describe("the title of the interview report"),
});

const resumePdfSchema = z.object({
  html: z.string().describe("HTML content of the resume"),
});

function createFallbackReport() {
  return {
    matchscore: 72,
    technicalSkills: [
      {
        question: "Explain how you would build a REST API with Node.js and Express.",
        intention: "Evaluate backend architecture and API design understanding.",
        answer:
          "I would structure the API with routes, controllers, and services, validate input, handle errors consistently, and use middleware for authentication and logging.",
      },
      {
        question: "How would you connect a React frontend to a MongoDB-backed backend?",
        intention: "Assess full-stack integration knowledge.",
        answer:
          "I would use Axios or Fetch on the frontend to call backend endpoints, keep API logic separated, and ensure data flows cleanly between the UI and the server.",
      },
    ],
    behavioralSkills: [
      {
        question: "Tell me about a time you learned a new technology quickly.",
        intention: "Measure adaptability and learning ability.",
        answer:
          "I enjoy learning by building small projects and practicing the concepts hands-on, which helps me adapt quickly to new tools and frameworks.",
      },
      {
        question: "How do you handle working with a team on a project?",
        intention: "Assess collaboration and communication.",
        answer:
          "I communicate clearly, ask questions when needed, and focus on completing tasks in a way that supports the team’s goals.",
      },
    ],
    skillGaps: [
      { skill: "Advanced React state management", severity: "Medium" },
      { skill: "Deployment and CI/CD workflows", severity: "Medium" },
      { skill: "Production-ready API security", severity: "High" },
    ],
    preparationPlan: [
      {
        day: 1,
        focus: "Strengthen backend fundamentals",
        tasks: ["Build a small Express API", "Practice route and middleware design"],
      },
      {
        day: 2,
        focus: "Improve frontend integration",
        tasks: ["Connect React UI to REST endpoints", "Handle loading and error states"],
      },
      {
        day: 3,
        focus: "Prepare for interviews",
        tasks: ["Review MERN project architecture", "Practice explaining your projects clearly"],
      },
    ],
    title: "Interview Report (AI fallback)",
  };
}

async function generateInterviewReport(resume, jobDescription, selfDescription) {
  try {
    if (!ai) {
      console.warn("GOOGLE_GENAI_API_KEY is not configured. Returning fallback report.");
      return createFallbackReport();
    }

    const prompt = `
You are an expert AI Interview Coach.

Analyze the following:

Resume:
${resume}

Job Description:
${jobDescription}

Self Description:
${selfDescription}

Return ONLY valid JSON.

Requirements:

1. Match Score:
- Give a score between 0 and 100.

2. Technical Questions:
- Generate EXACTLY 10 UNIQUE technical interview questions based on the resume and the job description.

Each answer must contain 70–120 words.

Do not repeat questions.

Return exactly 10 objects.
- Each question must include:
  - question
  - intention
  - answer

3. Behavioral Questions:
Generate EXACTLY 10 UNIQUE behavioral interview questions.

Use STAR interview format.

Return exactly 10 objects.
- Each question must include:
  - question
  - intention
  - answer

4. Skill Gaps:
-Identify 5 to 8 missing skills.- Each skill must have:
  - skill
  - severity (Low, Medium, High)

5. Preparation Plan:
-Generate a personalized 30-day interview roadmap.
- Each day must include:
  - day
  - focus
  - tasks (minimum 3 tasks)

6. Title:
- Generate a professional report title.

Return ONLY JSON.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
     config: {
  responseMimeType: "application/json",
},
    });

 const text = response.candidates?.[0]?.content?.parts?.[0]?.text;

if (!text) {
  throw new Error("No text returned from Gemini");
}

const result = JSON.parse(text);

console.log(result);

return result;
  } catch (error) {
    const message = error?.message || "";
    const isQuotaError = /429|quota|RESOURCE_EXHAUSTED|rate limit/i.test(message);

    if (isQuotaError) {
      console.warn("Gemini quota exhausted. Returning fallback interview report.");
      return createFallbackReport();
    }

    console.error("Gemini Error:");
    console.error(error);

      throw error;
  }
}
 
export { generateInterviewReport };
