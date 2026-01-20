import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Upload from './components/Upload';
import PDFList from './components/PDFList';
import Chat from './components/Chat';
import './App.css';

function App() {
  const [pdfs, setPdfs] = useState([]);
  const [selectedPDF, setSelectedPDF] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch all PDFs
  const fetchPDFs = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/pdf');
      setPdfs(response.data);
    } catch (error) {
      console.error('Error fetching PDFs:', error);
      alert('Error fetching PDFs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPDFs();
  }, []);

  // Handle new PDF upload
  const handleUploadSuccess = (newPDF) => {
    setPdfs([newPDF, ...pdfs]);
    alert('PDF uploaded successfully!');
  };

  // Handle PDF selection
  const handleSelectPDF = (pdf) => {
    setSelectedPDF(pdf);
  };

  // Handle PDF deletion
  const handleDeletePDF = async (id) => {
    if (window.confirm('Are you sure you want to delete this PDF?')) {
      try {
        await axios.delete(`/api/pdf/${id}`);
        setPdfs(pdfs.filter(pdf => pdf.id !== id));
        if (selectedPDF?.id === id) {
          setSelectedPDF(null);
        }
        alert('PDF deleted successfully');
      } catch (error) {
        console.error('Error deleting PDF:', error);
        alert('Error deleting PDF');
      }
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>📚 Study Helper</h1>
        <p>Upload PDFs and chat with AI about their content</p>
      </header>

      <div className="container">
        <div className="left-panel">
          <Upload onUploadSuccess={handleUploadSuccess} />
          <PDFList
            pdfs={pdfs}
            selectedPDF={selectedPDF}
            onSelectPDF={handleSelectPDF}
            onDeletePDF={handleDeletePDF}
            loading={loading}
          />
        </div>

        <div className="right-panel">
          {selectedPDF ? (
            <Chat pdf={selectedPDF} />
          ) : (
            <div className="no-pdf-selected">
              <p>Select a PDF to start chatting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
