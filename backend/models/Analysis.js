const mongoose = require('mongoose');

const FindingSchema = new mongoose.Schema({
  term: String,
  value: String,
  status: { type: String, enum: ['normal', 'abnormal', 'borderline', 'unknown'], default: 'unknown' },
  explanation: String,
}, { _id: false });

const TermSchema = new mongoose.Schema({
  term: String,
  definition: String,
}, { _id: false });

const EcgFindingsSchema = new mongoose.Schema({
  rhythm: String,
  possibleHeartAttackIndicators: [String],
  stSegmentChanges: String,
  qtInterval: String,
  conclusion: String,
}, { _id: false });

const KidneyFindingsSchema = new mongoose.Schema({
  stones: [{
    size: String,
    location: String,
    composition: String,
  }],
  renalFunction: String,
  additionalFindings: [String],
}, { _id: false });

const AnalysisSchema = new mongoose.Schema({
  analysisType: {
    type: String,
    enum: ['report', 'prescription'],
    required: true,
  },
  reportType: {
    type: String,
    enum: ['Lab Report', 'ECG', 'Kidney Report', 'Imaging', 'Other'],
    default: 'Other',
  },
  filename: {
    type: String,
    default: 'Text Input',
  },
  inputText: String,
  summary: {
    type: String,
    required: true,
  },
  criticality: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Low',
  },
  criticalityReason: String,
  findings: [FindingSchema],
  termDictionary: [TermSchema],
  urgentConcerns: [String],
  recommendations: [String],
  ecgFindings: EcgFindingsSchema,
  kidneyFindings: KidneyFindingsSchema,
  // Prescription specific
  prescriptionData: {
    doctorName: String,
    date: String,
    medicines: [{
      name: String,
      dosage: String,
      frequency: String,
      duration: String,
      instructions: String,
      riskLevel: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
      warnings: [String],
      alternatives: [String],
    }],
    overallRisk: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
    generalInstructions: [String],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

AnalysisSchema.index({ createdAt: -1 });
AnalysisSchema.index({ analysisType: 1 });

module.exports = mongoose.model('Analysis', AnalysisSchema);
