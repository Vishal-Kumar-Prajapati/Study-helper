const express = require('express');
const pdfController = require('../controllers/pdfController');

const router = express.Router();

// Get all PDFs
router.get('/', pdfController.getAllPDFs);

// Get single PDF details
router.get('/:id', pdfController.getPDFById);

// Delete PDF
router.delete('/:id', pdfController.deletePDF);

module.exports = router;
