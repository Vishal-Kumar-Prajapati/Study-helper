import React from 'react';
import './PDFList.css';

function PDFList({ pdfs, selectedPDF, onSelectPDF, onDeletePDF, loading }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="pdf-list-section">
      <h2>📂 Your PDFs ({pdfs.length})</h2>

      {loading ? (
        <p className="loading">Loading PDFs...</p>
      ) : pdfs.length === 0 ? (
        <p className="no-pdfs">No PDFs uploaded yet. Upload one to get started!</p>
      ) : (
        <div className="pdf-list">
          {pdfs.map((pdf) => (
            <div
              key={pdf.id}
              className={`pdf-item ${selectedPDF?.id === pdf.id ? 'active' : ''}`}
              onClick={() => onSelectPDF(pdf)}
            >
              <div className="pdf-info">
                <p className="pdf-name">{pdf.filename}</p>
                <p className="pdf-meta">
                  {formatFileSize(pdf.file_size)} • {formatDate(pdf.created_at)}
                </p>
              </div>
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeletePDF(pdf.id);
                }}
                title="Delete PDF"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PDFList;
