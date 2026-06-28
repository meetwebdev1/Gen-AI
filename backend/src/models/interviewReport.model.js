import mongoose from 'mongoose';

// Technical Skills
const technicalSkillsSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question is required']
  },
  intention: {
    type: String,
    required: [true, 'Intention is required']
  },
  answer: {
    type: String,
    required: [true, 'Answer is required']
  },
}, { _id: false });

// Behavioral Skills
const behavioralSkillsSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question is required']
  },
  intention: {
    type: String,
    required: [true, 'Intention is required']
  },
  answer: {
    type: String,
    required: [true, 'Answer is required']
  },
}, { _id: false }); 

// Skill Gaps
const skillGapsSchema = new mongoose.Schema({
  skill: {
    type: String,
    required: [true, 'Skill is required']
  },
  severity: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    required: [true, 'Severity is required']
  },
}, { _id: false });

// Preparation Plan
const preparationPlanSchema = new mongoose.Schema({
  day: {
    type: Number,
    required: [true, 'Day is required']
  },
  focus: {
    type: String,
    required: [true, 'Focus is required']
  },
  tasks: [
    {
      type: String,
      required: [true, 'Task is required']
    }
  ]
}, { _id: false });

// Main Schema
const interviewReportSchema = new mongoose.Schema({
  jobdescription: {
    type: String,
    required: [true, 'Job description is required']
  },
  resume: {
    type: String,
  },
  selfdescription: {
    type: String,
  },
  matchscore: {
    type: Number,
    min: 0,
    max: 100
  },
  technicalskills: [technicalSkillsSchema],
  behavioralskills: [behavioralSkillsSchema],
  skillgaps: [skillGapsSchema],
  preparationplan: [preparationPlanSchema], 
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Title is required']
  }


}, { timestamps: true });

const InterviewReportModel = mongoose.model('InterviewReportModel', interviewReportSchema);   

export default InterviewReportModel;