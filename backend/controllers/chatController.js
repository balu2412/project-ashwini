const { chat } = require('../services/geminiService');
const ChatHistory = require('../models/ChatHistory');

// @route   POST /api/chat
// @desc    Send a message and get AI response
// @access  Public
const sendMessage = async (req, res, next) => {
  try {
    const { message, sessionId, history = [] } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Message cannot be empty.',
      });
    }

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        error: 'Session ID is required.',
      });
    }

    // Get AI response
    const aiResponse = await chat(message.trim(), history);

    // Save/update chat history in DB
    let chatDoc = await ChatHistory.findOne({ sessionId });
    if (!chatDoc) {
      chatDoc = new ChatHistory({ sessionId, messages: [] });
    }

    chatDoc.messages.push(
      { role: 'user', content: message.trim() },
      { role: 'assistant', content: aiResponse }
    );
    await chatDoc.save();

    res.status(200).json({
      success: true,
      data: {
        response: aiResponse,
        sessionId,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/chat/:sessionId
// @desc    Get chat history for a session
// @access  Public
const getChatHistory = async (req, res, next) => {
  try {
    const { sessionId } = req.params;
    const chatDoc = await ChatHistory.findOne({ sessionId });

    res.status(200).json({
      success: true,
      data: chatDoc ? chatDoc.messages : [],
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { sendMessage, getChatHistory };
