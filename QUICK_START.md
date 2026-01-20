# 🚀 Quick Start Guide

## ✅ What's Been Created

Your complete Study Helper application has been set up with:

### Backend (Node.js + Express + SQLite)
- ✅ Express server on port 5000
- ✅ SQLite database for storing PDFs and chat history
- ✅ PDF upload handling with Multer
- ✅ Chat API endpoints
- ✅ REST API routes for all operations
- ✅ CORS enabled for frontend communication

### Frontend (React.js)
- ✅ Modern React UI with components
- ✅ PDF upload form
- ✅ PDF list display
- ✅ Chat interface with history
- ✅ Beautiful gradient design
- ✅ Responsive layout

### File Structure
```
e:\study_helper\
├── backend/
│   ├── uploads/              # Uploaded PDFs stored here
│   ├── routes/               # API endpoints
│   ├── controllers/          # Business logic
│   ├── app.js                # Main Express app
│   ├── database.js           # SQLite database
│   ├── study_helper.db       # Created on first run
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   └── package.json
├── README.md                 # Full documentation
├── QUICK_START.md            # This file
├── start.bat                 # Windows startup script
└── start.sh                  # Linux/Mac startup script
```

## 🎯 How to Run

### Option 1: Using Startup Scripts (Easiest)

**Windows:**
- Double-click `start.bat`
- Two terminal windows will open (one for backend, one for frontend)

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

### Option 2: Manual Start (in separate terminals)

**Terminal 1 - Start Backend:**
```bash
cd backend
npm start
```
You'll see: `Server running on http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm start
```
You'll see: `Compiled successfully!` and browser will open to `http://localhost:3000`

## 📝 Using the Application

1. **Upload a PDF**
   - Click "Choose PDF File" in the left panel
   - Select any PDF from your computer
   - Click "Upload"

2. **Select a PDF**
   - Click on any PDF in the list
   - The PDF details will appear in the right panel

3. **Chat About PDF Content**
   - Type your question in the chat input box
   - Click "Send"
   - AI will provide an answer based on the PDF

4. **View Chat History**
   - All previous questions and answers are stored
   - They appear automatically when you select a PDF

5. **Delete a PDF**
   - Click the 🗑️ button next to the PDF name
   - Confirm deletion
   - All associated chats are also deleted

## 🔧 API Endpoints

### PDF Management
- `POST /api/upload` - Upload PDF file
- `GET /api/pdf` - Get all PDFs
- `GET /api/pdf/:id` - Get PDF details
- `DELETE /api/pdf/:id` - Delete PDF

### Chat
- `POST /api/chat` - Send question, get answer
- `GET /api/chat/:pdf_id` - Get chat history

Example using curl:
```bash
# Upload PDF
curl -F "pdf=@myfile.pdf" http://localhost:5000/api/upload

# Get all PDFs
curl http://localhost:5000/api/pdf

# Send chat message
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"pdf_id": 1, "question": "What is this about?"}'
```

## 💾 Database

SQLite database file: `backend/study_helper.db`

**Tables:**
- **pdfs** - Stores PDF metadata (id, filename, filepath, file_size, upload_date)
- **chats** - Stores Q&A (id, pdf_id, question, answer, created_at)

Database is created automatically on first backend run.

## 🔒 Important Notes

### Currently Using Mock AI
The chat responses are currently **mock/placeholder** answers. This is intentional for testing.

### To Integrate Real AI (OpenAI)

1. Get API key from https://platform.openai.com/
2. Add to backend `.env` file:
   ```
   OPENAI_API_KEY=your_key_here
   ```
3. Install OpenAI library:
   ```bash
   cd backend
   npm install openai
   ```
4. Update `backend/controllers/chatController.js` to use real API

## 🐛 Troubleshooting

### Backend won't start
- Ensure Node.js is installed: `node --version`
- Check port 5000 is not in use
- Run from correct directory: `cd backend && npm start`

### Frontend won't compile
- Clear node_modules: `rm -rf node_modules`
- Reinstall: `npm install`
- Clear cache: `npm start -- --reset-cache`

### PDFs not uploading
- Check `backend/uploads/` folder exists
- Ensure file is valid PDF
- Check file size (max 50MB)
- Check backend is running on port 5000

### Database not found
- Delete `backend/study_helper.db` 
- Restart backend to recreate
- Tables will be created automatically

## 🚀 Next Steps / Future Enhancements

1. **Real PDF Text Extraction**
   - Install `npm install pdf-parse`
   - Update upload controller to extract text
   
2. **OpenAI Integration**
   - Get API key
   - Update chat controller with real LLM
   
3. **User Authentication**
   - Add JWT token system
   - Create user login/registration
   
4. **Cloud Storage**
   - Migrate to AWS S3 or similar
   - Store files in cloud instead of local
   
5. **Advanced Features**
   - PDF highlighting
   - Multiple file type support
   - Admin dashboard

## 📚 Project Files Reference

| File | Purpose |
|------|---------|
| `backend/app.js` | Main Express server, middleware setup |
| `backend/database.js` | SQLite connection and tables |
| `backend/routes/*.js` | API endpoint definitions |
| `backend/controllers/*.js` | Business logic for each route |
| `frontend/src/App.js` | Main React component |
| `frontend/src/components/Upload.js` | PDF upload form |
| `frontend/src/components/PDFList.js` | List of PDFs |
| `frontend/src/components/Chat.js` | Chat interface |

## ✨ Features Breakdown

- ✅ **Local Storage**: All data stored on your machine
- ✅ **No Backend Services**: Runs 100% locally (except optional AI)
- ✅ **Automatic Database**: SQLite created on first run
- ✅ **File Upload**: Multer handles large files
- ✅ **Chat History**: All conversations saved
- ✅ **Responsive Design**: Works on desktop and tablet
- ✅ **Real-time UI**: Updates instantly after actions
- ✅ **Error Handling**: Graceful error messages

---

**Enjoy your Study Helper application!** 📚✨
