const db = require('../database');
const fs = require('fs');
const path = require('path');
const { extractPDFText } = require('../utils/pdfUtils');

// Upload PDF
exports.uploadPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = path.join(__dirname, '../uploads', req.file.filename);
    let textContent = '';

    // Extract text from PDF
    try {
      const pdfData = await extractPDFText(filePath);
      textContent = pdfData.fullText;
    } catch (extractError) {
      console.warn('PDF text extraction warning:', extractError.message);
      // Continue without extracted text
    }

    // Store in database with extracted text
    const result = await db.run(
      'INSERT INTO pdfs (filename, filepath, file_size, text_content) VALUES (?, ?, ?, ?)',
      [req.file.originalname, req.file.filename, req.file.size, textContent]
    );

    res.status(201).json({
      message: 'PDF uploaded successfully',
      id: result.lastID,
      filename: req.file.originalname,
      file_size: req.file.size,
      textExtracted: textContent.length > 0
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all PDFs
exports.getAllPDFs = async (req, res) => {
  try {
    const pdfs = await db.all('SELECT * FROM pdfs ORDER BY created_at DESC');
    res.json(pdfs || []);
  } catch (error) {
    console.error('Get PDFs error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get single PDF
exports.getPDFById = async (req, res) => {
  try {
    const pdf = await db.get('SELECT * FROM pdfs WHERE id = ?', [req.params.id]);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }
    res.json(pdf);
  } catch (error) {
    console.error('Get PDF error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Delete PDF
exports.deletePDF = async (req, res) => {
  try {
    const pdf = await db.get('SELECT * FROM pdfs WHERE id = ?', [req.params.id]);
    
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    // Delete file from filesystem
    const filePath = path.join(__dirname, '../uploads', pdf.filepath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from database (cascades to chats)
    await db.run('DELETE FROM pdfs WHERE id = ?', [req.params.id]);

    res.json({ message: 'PDF deleted successfully' });
  } catch (error) {
    console.error('Delete PDF error:', error);
    res.status(500).json({ error: error.message });
  }
};
