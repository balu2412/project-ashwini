const Groq = require('groq-sdk');

const apiKey = process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error(
    'Missing environment variable GROQ_API_KEY. Copy backend/.env.example to backend/.env and set GROQ_API_KEY with your Groq/Gemini API key.'
  );
}

const groq = new Groq({ apiKey });

// ─── Helpers ──────────────────────────────────────────────────────────────────

const safeParseJSON = (text) => {
  try {
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return null;
  }
};

// ─── Report Analyzer ─────────────────────────────────────────────────────────

const analyzeReport = async (textContent, reportType, imageBuffer, mimeType) => {
  const messages = [];

  // Build user message content
  const userContent = [];

  // If image is provided, include it as base64
  if (imageBuffer) {
    const base64Image = imageBuffer.toString('base64');
    userContent.push({
      type: 'image_url',
      image_url: {
        url: `data:${mimeType || 'image/jpeg'};base64,${base64Image}`,
      },
    });
  }

  const reportPrompt = `You are a medical report analyst AI. Analyze this ${reportType} medical report.
${textContent ? `\nReport content:\n${textContent}` : ''}

Return ONLY valid JSON (no markdown, no extra text):
{
  "summary": "plain-language 2-3 sentence summary a patient can understand",
  "criticality": "Low or Medium or High",
  "criticalityReason": "one sentence explaining why this level",
  "findings": [
    { "term": "parameter name", "value": "measured value", "status": "normal or abnormal or borderline", "explanation": "simple explanation" }
  ],
  "termDictionary": [
    { "term": "medical word", "definition": "plain definition" }
  ],
  "urgentConcerns": ["any urgent issue"],
  "recommendations": ["what patient should do next"],
  ${reportType === 'ECG' ? `"ecgFindings": { "rhythm": "...", "possibleHeartAttackIndicators": ["..."], "stSegmentChanges": "...", "qtInterval": "...", "conclusion": "..." },` : ''}
  ${reportType === 'Kidney Report' ? `"kidneyFindings": { "stones": [{ "size": "...", "location": "...", "composition": "..." }], "renalFunction": "...", "additionalFindings": ["..."] },` : ''}
  "reportType": "${reportType}"
}

Rules:
- criticality High = critically abnormal values needing urgent care
- criticality Medium = values needing doctor consultation  
- criticality Low = all values within acceptable range
- Use simple language, not complex medical jargon`;

  userContent.push({ type: 'text', text: reportPrompt });

  messages.push({ role: 'user', content: userContent });

  // Use vision model if image provided, text model otherwise
  const model = imageBuffer
    ? 'meta-llama/llama-4-scout-17b-16e-instruct'
    : 'llama-3.3-70b-versatile';

  const response = await groq.chat.completions.create({
    model,
    messages,
    max_tokens: 2000,
    temperature: 0.3,
  });

  const responseText = response.choices[0]?.message?.content || '';
  const parsed = safeParseJSON(responseText);

  if (!parsed) {
    throw new Error('Failed to parse AI response. Please try again.');
  }

  return parsed;
};

// ─── Prescription Analyzer ────────────────────────────────────────────────────

const analyzePrescription = async (textContent, imageBuffer, mimeType) => {
  const userContent = [];

  if (imageBuffer) {
    const base64Image = imageBuffer.toString('base64');
    userContent.push({
      type: 'image_url',
      image_url: {
        url: `data:${mimeType || 'image/jpeg'};base64,${base64Image}`,
      },
    });
  }

  const prescriptionPrompt = `You are a clinical pharmacist AI. Analyze this prescription.
${textContent ? `\nPrescription content:\n${textContent}` : ''}

Return ONLY valid JSON (no markdown, no extra text):
{
  "doctorName": "doctor name or Not specified",
  "date": "date or Not specified",
  "overallRisk": "Low or Medium or High",
  "summary": "2-sentence plain language summary of what this treats",
  "medicines": [
    {
      "name": "medicine name",
      "dosage": "e.g. 500mg",
      "frequency": "e.g. twice daily",
      "duration": "e.g. 7 days",
      "instructions": "e.g. after food",
      "riskLevel": "Low or Medium or High",
      "warnings": ["side effect or interaction warning"],
      "alternatives": ["cheaper generic or OTC alternative"]
    }
  ],
  "generalInstructions": ["overall instruction"]
}

Rules:
- riskLevel High = strong antibiotics, steroids, blood thinners, unusually high doses
- riskLevel Medium = standard prescription drugs needing monitoring
- riskLevel Low = common safe medicines
- Suggest affordable generic alternatives where safe`;

  userContent.push({ type: 'text', text: prescriptionPrompt });

  const model = imageBuffer
    ? 'meta-llama/llama-4-scout-17b-16e-instruct'
    : 'llama-3.3-70b-versatile';

  const response = await groq.chat.completions.create({
    model,
    messages: [{ role: 'user', content: userContent }],
    max_tokens: 2000,
    temperature: 0.3,
  });

  const responseText = response.choices[0]?.message?.content || '';
  const parsed = safeParseJSON(responseText);

  if (!parsed) {
    throw new Error('Failed to parse prescription data. Please try again.');
  }

  return parsed;
};

// ─── AI Health Chat ───────────────────────────────────────────────────────────

const chat = async (message, conversationHistory = []) => {
  const systemPrompt = `You are Ashwini, a compassionate AI Health Co-Pilot. You are NOT a doctor.

Rules:
1. Provide accurate, educational health information in simple language
2. NEVER diagnose conditions or prescribe treatments
3. For any symptoms or treatment questions, ALWAYS say: "Please consult a qualified doctor"
4. You can explain: how diseases work, what tests do, anatomy, medications in general, healthy lifestyle
5. Be warm, supportive, and easy to understand
6. Keep responses to 2-3 paragraphs maximum
7. If asked in Hindi or Telugu, reply in that language

You are named after the Sanskrit word for "hope".`;

  const messages = [
    { role: 'system', content: systemPrompt },
    ...conversationHistory.map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.content,
    })),
    { role: 'user', content: message },
  ];

  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages,
    max_tokens: 800,
    temperature: 0.7,
  });

  return response.choices[0]?.message?.content || 'Sorry, I could not generate a response. Please try again.';
};

module.exports = { analyzeReport, analyzePrescription, chat };
