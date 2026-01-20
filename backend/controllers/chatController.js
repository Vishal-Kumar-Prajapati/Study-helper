const db = require('../database');
const { searchPDFContent, extractPDFText, formatAnswerWithReference } = require('../utils/pdfUtils');
const path = require('path');
const fs = require('fs');

// Send message and get answer
exports.sendMessage = async (req, res) => {
  try {
    const { pdf_id, question } = req.body;

    if (!pdf_id || !question) {
      return res.status(400).json({ error: 'pdf_id and question are required' });
    }

    // Check if PDF exists and get text content
    const pdf = await db.get('SELECT * FROM pdfs WHERE id = ?', [pdf_id]);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    let answer = null;
    let pageNumber = null;
    let formattedAnswer = '';

    try {
      // If text content not in database, try extracting it
      let textContent = pdf.text_content;
      
      if (!textContent) {
        const filePath = path.join(__dirname, '../uploads', pdf.filepath);
        if (fs.existsSync(filePath)) {
          const pdfData = await extractPDFText(filePath);
          textContent = pdfData.fullText;
          
          // Update database with extracted text
          await db.run(
            'UPDATE pdfs SET text_content = ? WHERE id = ?',
            [textContent, pdf_id]
          );
        }
      }

      // Search for answer in PDF content
      if (textContent) {
        // Parse text content back to pages format
        const pdfData = {
          pages: textContent.split('\n\n').map((section, idx) => ({
            pageNumber: Math.floor(idx / 10) + 1,
            text: section
          })),
          fullText: textContent
        };

        answer = searchPDFContent(question, pdfData);
        pageNumber = answer.pageNumber;
        
        // Format the answer with reference
        formattedAnswer = answer.found
          ? `${answer.answer}\n\n📄 Reference: ${pdf.filename} (Page ${answer.pageNumber})`
          : `❌ Not Found\n\nThis information is not available in the selected PDF (${pdf.filename}). Please try asking about content that exists in the document.`;
      } else {
        formattedAnswer = `❌ Not Found\n\nCould not extract text from PDF. Please ensure the PDF contains readable text.`;
      }
    } catch (extractError) {
      console.error('Error processing PDF:', extractError);
      formattedAnswer = `❌ Not Found\n\nError analyzing the PDF. Please try again later.`;
    }

    // Save to database
    const result = await db.run(
      'INSERT INTO chats (pdf_id, question, answer, page_number) VALUES (?, ?, ?, ?)',
      [pdf_id, question, formattedAnswer, pageNumber || 0]
    );

    res.status(201).json({
      id: result.lastID,
      pdf_id,
      question,
      answer: formattedAnswer,
      pageNumber: pageNumber || 'N/A',
      created_at: new Date().toISOString()
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get chat history for a PDF
exports.getChatHistory = async (req, res) => {
  try {
    const { pdf_id } = req.params;

    // Check if PDF exists
    const pdf = await db.get('SELECT * FROM pdfs WHERE id = ?', [pdf_id]);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    // Get chat history
    const chats = await db.all(
      'SELECT * FROM chats WHERE pdf_id = ? ORDER BY created_at ASC',
      [pdf_id]
    );

    res.json({
      pdf_id,
      filename: pdf.filename,
      chats: chats || []
    });
  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({ error: error.message });
  }
};
