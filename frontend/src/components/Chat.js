import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './Chat.css';

function Chat({ pdf }) {
  const [chats, setChats] = useState([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingHistory, setFetchingHistory] = useState(false);
  const messagesEndRef = useRef(null);

  // Fetch chat history
  const fetchChatHistory = async () => {
    try {
      setFetchingHistory(true);
      const response = await axios.get(`/api/chat/${pdf.id}`);
      setChats(response.data.chats);
    } catch (error) {
      console.error('Error fetching chat history:', error);
      alert('Error loading chat history');
    } finally {
      setFetchingHistory(false);
    }
  };

  useEffect(() => {
    if (pdf) {
      fetchChatHistory();
    }
  }, [pdf]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chats]);

  // Handle send message
  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!question.trim()) {
      alert('Please type a question');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post('/api/chat', {
        pdf_id: pdf.id,
        question: question.trim()
      });

      setChats([...chats, response.data]);
      setQuestion('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error sending message');
    } finally {
      setLoading(false);
    }
  };

  // Check if answer is "not found"
  const isNotFound = (answer) => {
    return answer && (answer.includes('❌ Not Found') || answer.includes('not available'));
  };

  // Extract page reference from answer
  const extractPageRef = (answer) => {
    const match = answer.match(/Page (\d+)/);
    return match ? match[1] : null;
  };

  return (
    <div className="chat-section">
      <div className="chat-header">
        <h2>💬 Chat</h2>
        <p className="chat-filename">{pdf.filename}</p>
      </div>

      <div className="chat-messages">
        {fetchingHistory ? (
          <p className="loading">Loading chat history...</p>
        ) : chats.length === 0 ? (
          <p className="no-chats">
            No chats yet. Ask a question about this PDF to get started!
          </p>
        ) : (
          chats.map((chat) => (
            <div key={chat.id} className="chat-item">
              <div className="message user-message">
                <p className="label">You</p>
                <p className="text">{chat.question}</p>
              </div>
              <div className={`message ${isNotFound(chat.answer) ? 'ai-message-error' : 'ai-message'}`}>
                <p className="label">AI Response</p>
                <p className="text">{chat.answer}</p>
                {!isNotFound(chat.answer) && extractPageRef(chat.answer) && (
                  <p className="page-ref">📖 Page {extractPageRef(chat.answer)}</p>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="chat-form">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about the PDF..."
          disabled={loading}
          className="chat-input"
        />
        <button type="submit" disabled={loading} className="send-btn">
          {loading ? 'Analyzing...' : 'Send'}
        </button>
      </form>
    </div>
  );
}

export default Chat;
