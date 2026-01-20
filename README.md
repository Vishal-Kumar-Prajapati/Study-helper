# Study Helper - PDF Chat Application

A web application where students can upload PDF files and chat with an AI about the content. The app stores all data locally for easy access and retrieval.

## Features

- 📄 **PDF Upload** - Upload PDF files with instant storage
- 💬 **Chat Interface** - Ask questions about PDF content
- 💾 **Data Storage** - All uploads and chats are stored locally
- 📊 **Chat History** - View previous conversations for each PDF
- 🗑️ **PDF Management** - Delete PDFs when no longer needed
- 🎨 **Modern UI** - Clean and intuitive user interface

## Tech Stack

### Backend
- **Node.js + Express** - REST API server
- **SQLite** - Local database
- **Multer** - File upload handling
- **PDF-Parse** - PDF text extraction (future enhancement)

### Frontend
- **React.js** - User interface
- **Axios** - HTTP client
- **CSS3** - Styling

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Backend Setup

```bash
cd backend
npm install
```

### Frontend Setup

```bash
cd frontend
npm install
```

## Running the Application

### Start Backend

```bash
cd backend
npm start
```

Backend will run on `http://localhost:5000`

### Start Frontend (in a new terminal)

```bash
cd frontend
npm start
```

Frontend will run on `http://localhost:3000`

## Project Structure

```
study_helper/
├── backend/
│   ├── uploads/              # PDF storage
│   ├── routes/               # API routes
│   ├── controllers/          # Route handlers
│   ├── models/               # Database models
│   ├── app.js                # Express server
│   ├── database.js           # SQLite setup
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/       # React components
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    ├── public/
    │   └── index.html
    └── package.json
```

## API Endpoints

### PDF Management
- `POST /api/upload` - Upload a PDF file
- `GET /api/pdf` - Get all PDFs
- `GET /api/pdf/:id` - Get single PDF details
- `DELETE /api/pdf/:id` - Delete a PDF

### Chat
- `POST /api/chat` - Send a message and get answer
- `GET /api/chat/:pdf_id` - Get chat history for a PDF

## Future Enhancements

- Real PDF text extraction with `pdf-parse`
- OpenAI API integration for intelligent answers
- User authentication and accounts
- Cloud storage support (AWS S3)
- PDF annotation and highlighting
- Support for multiple file types

## License

MIT
