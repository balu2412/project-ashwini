const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { analyzeReportController } = require('../controllers/reportController');

router.post('/analyze', upload.single('reportImage'), analyzeReportController);

module.exports = router;
