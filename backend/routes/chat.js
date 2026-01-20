const express = require('express');
const chatController = require('../controllers/chatController');

const router = express.Router();

// Send message and get answer
router.post('/', chatController.sendMessage);

// Get chat history for a PDF
router.get('/:pdf_id', chatController.getChatHistory);

module.exports = router;
