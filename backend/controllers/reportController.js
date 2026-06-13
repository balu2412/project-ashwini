const { analyzeReport } = require('../services/geminiService');
const Analysis = require('../models/Analysis');

// @route   POST /api/report/analyze
// @desc    Analyze a medical report (text or image)
// @access  Public
const analyzeReportController = async (req, res, next) => {
  try {
    const { reportType = 'Other', textContent } = req.body;
    const file = req.file;

    if (!textContent && !file) {
      return res.status(400).json({
        success: false,
        error: 'Please provide either text content or an image file.',
      });
    }

    const VALID_TYPES = ['Lab Report', 'ECG', 'Kidney Report', 'Imaging', 'Other'];
    if (!VALID_TYPES.includes(reportType)) {
      return res.status(400).json({
        success: false,
        error: `Invalid report type. Choose from: ${VALID_TYPES.join(', ')}`,
      });
    }

    // Call Gemini AI service
    const analysisResult = await analyzeReport(
      textContent || null,
      reportType,
      file ? file.buffer : null,
      file ? file.mimetype : null
    );

    // Save to database
    const savedAnalysis = await Analysis.create({
      analysisType: 'report',
      reportType,
      filename: file ? file.originalname : 'Text Input',
      inputText: textContent || null,
      summary: analysisResult.summary || 'Analysis completed.',
      criticality: analysisResult.criticality || 'Low',
      criticalityReason: analysisResult.criticalityReason || '',
      findings: analysisResult.findings || [],
      termDictionary: analysisResult.termDictionary || [],
      urgentConcerns: analysisResult.urgentConcerns || [],
      recommendations: analysisResult.recommendations || [],
      ecgFindings: analysisResult.ecgFindings || null,
      kidneyFindings: analysisResult.kidneyFindings || null,
    });

    res.status(200).json({
      success: true,
      data: {
        id: savedAnalysis._id,
        ...analysisResult,
        createdAt: savedAnalysis.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { analyzeReportController };
