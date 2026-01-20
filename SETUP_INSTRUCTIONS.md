# 📋 Complete Setup Instructions

## ✅ What Has Been Done

Your **Study Helper** application has been completely created with all necessary files and dependencies installed. Here's what's ready:

### ✨ Backend Created
- Express.js server with REST API
- SQLite database (`study_helper.db` created automatically)
- PDF upload system with file validation
- Chat endpoint with mock AI responses
- All routes configured (upload, chat, pdf management)
- CORS enabled for frontend access
- npm dependencies installed ✓

### ✨ Frontend Created
- React.js application with 3 main components
- Upload component for PDF selection
- PDF List component showing all uploaded files
- Chat component with real-time messaging
- Beautiful UI with gradient design
- Axios configured for API communication
- npm dependencies installed ✓

### ✨ Database
- SQLite with two tables:
  - **pdfs** table: stores file info
  - **chats** table: stores Q&A history
- Automatic creation on first backend run
- Foreign key constraints enabled

---

## 🎯 How to Start Using the Application

### Step 1: Start Backend (Terminal 1)
```bash
cd e:\study_helper\backend
npm start
```

**Expected Output:**
```
> node app.js
Connected to SQLite database at C:\...\study_helper.db
PDFs table ready
Chats table ready
Server running on http://localhost:5000
```

✅ If you see "Server running on http://localhost:5000" - Backend is ready!

---

### Step 2: Start Frontend (Terminal 2)
```bash
cd e:\study_helper\frontend
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view study-helper-frontend in the browser.
Local: http://localhost:3000
```

✅ Browser should auto-open to http://localhost:3000

---

## 🖥️ Testing the Application

Once both are running:

### Test 1: Upload PDF
1. On http://localhost:3000, look for "📄 Upload PDF" section
2. Click "Choose PDF File"
3. Select any PDF from your computer
4. Click "Upload"
5. Should see success message and PDF appears in list

**PDF saved to:** `backend/uploads/` folder

### Test 2: Select PDF
1. Click on the uploaded PDF in the list
2. PDF details appear in right panel

### Test 3: Chat About PDF
1. Type question: "What is this document about?"
2. Click "Send"
3. AI will generate a response (currently mock response)
4. Message appears in chat history

### Test 4: View Chat History
1. Select same PDF again
2. Previous chat messages appear

### Test 5: Delete PDF
1. Click 🗑️ button next to PDF
2. Confirm deletion
3. PDF and all its chats are removed

---

## 📁 Key Folders & Files

```
study_helper/
│
├── backend/
│   ├── uploads/                    # Your uploaded PDFs go here
│   │   └── [PDF files stored here]
│   │
│   ├── routes/                     # API endpoint definitions
│   │   ├── upload.js               # PDF upload endpoint
│   │   ├── chat.js                 # Chat endpoint
│   │   └── pdf.js                  # PDF management endpoint
│   │
│   ├── controllers/                # Business logic
│   │   ├── pdfController.js        # PDF operations (upload, delete, list)
│   │   └── chatController.js       # Chat operations (send, history)
│   │
│   ├── app.js                      # Main Express server
│   ├── database.js                 # SQLite database setup
│   ├── study_helper.db             # Database file (auto-created)
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Upload.js           # Upload form component
│   │   │   ├── Upload.css
│   │   │   ├── PDFList.js          # PDF list component
│   │   │   ├── PDFList.css
│   │   │   ├── Chat.js             # Chat component
│   │   │   └── Chat.css
│   │   │
│   │   ├── App.js                  # Main app component
│   │   ├── App.css
│   │   └── index.js
│   │
│   ├── public/
│   │   └── index.html              # HTML entry point
│   │
│   └── package.json
│
├── README.md                       # Full documentation
├── QUICK_START.md                  # Quick reference guide
├── SETUP_INSTRUCTIONS.md           # This file
├── start.bat                       # Windows startup script
└── start.sh                        # Linux/Mac startup script
```

---

## 🔌 API Endpoints (Test with Postman or curl)

### Upload PDF
```bash
curl -F "pdf=@test.pdf" http://localhost:5000/api/upload
```

### Get All PDFs
```bash
curl http://localhost:5000/api/pdf
```

### Send Chat Message
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"pdf_id": 1, "question": "What is this?"}'
```

### Get Chat History
```bash
curl http://localhost:5000/api/chat/1
```

### Delete PDF
```bash
curl -X DELETE http://localhost:5000/api/pdf/1
```

---

## 🔄 How Data Flows

```
User Upload PDF
    ↓
Frontend: Upload.js
    ↓
POST /api/upload (Multer middleware)
    ↓
Backend: pdfController.uploadPDF()
    ↓
Save to: backend/uploads/[filename]
    ↓
Save metadata to: SQLite pdfs table
    ↓
Return response to Frontend
    ↓
Frontend: PDFList updates with new PDF
```

---

```
User Asks Question
    ↓
Frontend: Chat.js
    ↓
POST /api/chat {pdf_id, question}
    ↓
Backend: chatController.sendMessage()
    ↓
Generate answer (currently mock)
    ↓
Save to: SQLite chats table
    ↓
Return answer to Frontend
    ↓
Frontend: Display in chat history
```

---

## ⚙️ Configuration

### Backend Port
- Default: `5000`
- Change in `backend/app.js`: `const PORT = process.env.PORT || 5000`

### Frontend Proxy
- Set in `frontend/package.json`: `"proxy": "http://localhost:5000"`
- This allows frontend to call `/api/*` without full URL

### Database
- Location: `backend/study_helper.db`
- Type: SQLite (file-based, no setup needed)
- Auto-created on first backend run

### Upload Folder
- Location: `backend/uploads/`
- Max file size: 50MB
- Auto-created on first upload

---

## 🚨 Common Issues & Solutions

### Issue: "EADDRINUSE" - Port already in use
**Solution:**
- Find process using port 5000: `netstat -ano | findstr :5000`
- Kill it or change port in `backend/app.js`

### Issue: "Module not found" errors
**Solution:**
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend  
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: PDFs not uploading
**Solution:**
- Check `backend/uploads/` folder is writable
- Ensure file is valid PDF
- Check file size (max 50MB)
- Check backend console for errors

### Issue: Frontend won't compile
**Solution:**
```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

### Issue: Cannot connect frontend to backend
**Solution:**
- Ensure backend is running on http://localhost:5000
- Check firewall isn't blocking port 5000
- Verify proxy setting in `frontend/package.json`
- Check browser console (F12) for CORS errors

---

## 🔮 Next Features to Add

### 1. Real PDF Text Extraction
Replace mock in `backend/controllers/chatController.js`:
```bash
npm install pdf-parse pdfjs-dist
```

### 2. OpenAI Integration
Add to `backend/.env`:
```
OPENAI_API_KEY=your_api_key_here
```

Update chat controller to use real LLM.

### 3. User Authentication
Add JWT token system for multi-user support.

### 4. Cloud Storage
Migrate from local uploads to AWS S3 or similar.

### 5. Advanced Chat
- Document summarization
- Citation/reference tracking
- Multi-PDF searching

---

## 📊 Database Schema

### pdfs Table
```sql
CREATE TABLE pdfs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  filename TEXT NOT NULL,           -- Original filename
  filepath TEXT NOT NULL,           -- Saved filename
  file_size INTEGER,                -- Size in bytes
  upload_date DATETIME,             -- When uploaded
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### chats Table
```sql
CREATE TABLE chats (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pdf_id INTEGER NOT NULL,          -- Reference to pdfs table
  question TEXT NOT NULL,           -- User's question
  answer TEXT NOT NULL,             -- AI's answer
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pdf_id) REFERENCES pdfs(id) ON DELETE CASCADE
);
```

---

## ✅ Verification Checklist

- [x] Backend folder created with all files
- [x] Frontend folder created with all files
- [x] Backend dependencies installed (`npm install`)
- [x] Frontend dependencies installed (`npm install`)
- [x] SQLite database ready
- [x] API endpoints defined
- [x] React components created
- [x] Styling completed
- [x] Start scripts created
- [x] Documentation written

---

## 🎉 You're All Set!

Your Study Helper application is **ready to use**!

### Quick Start:
1. Terminal 1: `cd backend && npm start`
2. Terminal 2: `cd frontend && npm start`
3. Visit `http://localhost:3000`
4. Upload a PDF and start chatting!

---

For more details, see [README.md](README.md) or [QUICK_START.md](QUICK_START.md)
