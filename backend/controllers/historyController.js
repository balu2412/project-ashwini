const Analysis = require('../models/Analysis');

// @route   GET /api/history
// @desc    Get all analysis history
// @access  Public
const getHistory = async (req, res, next) => {
  try {
    const { type, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (type && ['report', 'prescription'].includes(type)) {
      filter.analysisType = type;
    }

    const total = await Analysis.countDocuments(filter);
    const analyses = await Analysis.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .select('analysisType reportType filename summary criticality createdAt');

    res.status(200).json({
      success: true,
      data: analyses,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/history/:id
// @desc    Get a single analysis by ID
// @access  Public
const getAnalysisById = async (req, res, next) => {
  try {
    const analysis = await Analysis.findById(req.params.id);
    if (!analysis) {
      return res.status(404).json({ success: false, error: 'Analysis not found.' });
    }
    res.status(200).json({ success: true, data: analysis });
  } catch (error) {
    next(error);
  }
};

// @route   DELETE /api/history/:id
// @desc    Delete a single analysis
// @access  Public
const deleteAnalysis = async (req, res, next) => {
  try {
    const analysis = await Analysis.findByIdAndDelete(req.params.id);
    if (!analysis) {
      return res.status(404).json({ success: false, error: 'Analysis not found.' });
    }
    res.status(200).json({ success: true, message: 'Analysis deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

// @route   DELETE /api/history
// @desc    Clear all history
// @access  Public
const clearHistory = async (req, res, next) => {
  try {
    await Analysis.deleteMany({});
    res.status(200).json({ success: true, message: 'All history cleared.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getHistory, getAnalysisById, deleteAnalysis, clearHistory };
