const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { analyzePrescriptionController } = require('../controllers/prescriptionController');

router.post('/analyze', upload.single('prescriptionImage'), analyzePrescriptionController);

module.exports = router;
