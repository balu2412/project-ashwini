const { analyzePrescription } = require('../services/geminiService');
const Analysis = require('../models/Analysis');

// @route   POST /api/prescription/analyze
// @desc    Analyze a prescription (text or image)
// @access  Public
const analyzePrescriptionController = async (req, res, next) => {
  try {
    const { textContent } = req.body;
    const file = req.file;

    if (!textContent && !file) {
      return res.status(400).json({
        success: false,
        error: 'Please provide either text content or an image file.',
      });
    }

    // Call Gemini AI service
    const prescriptionResult = await analyzePrescription(
      textContent || null,
      file ? file.buffer : null,
      file ? file.mimetype : null
    );

    // Save to database
    const savedAnalysis = await Analysis.create({
      analysisType: 'prescription',
      filename: file ? file.originalname : 'Text Input',
      inputText: textContent || null,
      summary: prescriptionResult.summary || 'Prescription analysis completed.',
      criticality: prescriptionResult.overallRisk || 'Low',
      prescriptionData: {
        doctorName: prescriptionResult.doctorName,
        date: prescriptionResult.date,
        medicines: prescriptionResult.medicines || [],
        overallRisk: prescriptionResult.overallRisk || 'Low',
        generalInstructions: prescriptionResult.generalInstructions || [],
      },
    });

    res.status(200).json({
      success: true,
      data: {
        id: savedAnalysis._id,
        ...prescriptionResult,
        createdAt: savedAnalysis.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { analyzePrescriptionController };
