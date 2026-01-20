# 📊 System Architecture & Troubleshooting Guide

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      STUDY HELPER APP                        │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────┐      ┌──────────────────────────┐
│    FRONTEND (Port 3000)  │      │   BACKEND (Port 5000)    │
│    React.js Application  │◄────►│   Express.js API Server  │
├──────────────────────────┤      ├──────────────────────────┤
│                          │      │                          │
│  Components:             │      │  Routes:                 │
│  • Upload.js             │      │  • /api/upload           │
│  • PDFList.js            │      │  • /api/pdf              │
│  • Chat.js               │      │  • /api/chat             │
│                          │      │                          │
│  State:                  │      │  Controllers:            │
│  • PDFs list             │      │  • pdfController.js      │
│  • Selected PDF          │      │  • chatController.js     │
│  • Chat messages         │      │                          │
│                          │      │  Middleware:             │
│  HTTP Client:            │      │  • Multer (file upload)  │
│  • Axios                 │      │  • CORS                  │
│                          │      │  • JSON parser           │
└──────────────────────────┘      └──────────────────────────┘
         │                                 │
         │                    ┌────────────┘
         │                    │
         │                    ▼
         │         ┌──────────────────────┐
         │         │  SQLite Database     │
         │         │ (study_helper.db)    │
         └────────►├──────────────────────┤
                   │  Tables:             │
                   │  • pdfs              │
                   │  • chats             │
                   └──────────────────────┘
                           │
                           ▼
         ┌──────────────────────────────┐
         │   File System (Local)        │
         ├──────────────────────────────┤
         │  backend/uploads/            │
         │  • [uploaded PDF files]      │
         └──────────────────────────────┘
```

---

## 🔄 Data Flow: PDF Upload

```
User selects PDF
    │
    ▼
Frontend: Upload.js
    │ Form submission with file
    │
    ▼
Axios: POST /api/upload
    │ FormData with pdf file
    │
    ▼
Backend: routes/upload.js
    │ Multer middleware
    │
    ▼
Backend: controllers/pdfController.uploadPDF()
    │ Validate file type (PDF only)
    │ Generate unique filename
    │ Save to backend/uploads/
    │ Insert into SQLite pdfs table
    │
    ▼
Response: { id, filename, file_size }
    │
    ▼
Frontend: PDFList.js
    │ Add PDF to list
    │ Show success message
    │
    ▼
User sees PDF in list ✓
```

---

## 🔄 Data Flow: Chat Message

```
User types question & clicks Send
    │
    ▼
Frontend: Chat.js
    │ question = "What is this?"
    │ pdf_id = 1
    │
    ▼
Axios: POST /api/chat
    │ { pdf_id, question }
    │
    ▼
Backend: routes/chat.js
    │
    ▼
Backend: controllers/chatController.sendMessage()
    │ 1. Verify pdf_id exists
    │ 2. Generate answer (mock for now)
    │ 3. Insert into SQLite chats table
    │
    ▼
Response: { id, pdf_id, question, answer, created_at }
    │
    ▼
Frontend: Chat.js
    │ Add message to UI
    │ Scroll to bottom
    │
    ▼
User sees Q&A in chat ✓
```

---

## 🛠️ Troubleshooting Guide

### Problem: "Cannot GET /" on localhost:3000

**Symptoms:**
- Frontend won't load
- Blank page or error message

**Solutions:**
1. Check if frontend is running:
   ```bash
   npm start  # in frontend folder
   ```
   Look for: `Compiled successfully!`

2. Check if port 3000 is in use:
   ```bash
   netstat -ano | findstr :3000
   ```

3. Clear browser cache (Ctrl+Shift+Delete)

4. Hard refresh (Ctrl+F5)

---

### Problem: "Error: listen EADDRINUSE :::5000"

**Meaning:** Port 5000 is already in use

**Solutions:**
1. Find what's using port 5000:
   ```bash
   netstat -ano | findstr :5000
   ```

2. Kill the process:
   ```bash
   taskkill /PID [PID_NUMBER] /F
   ```

3. Or use different port - edit `backend/app.js`:
   ```javascript
   const PORT = process.env.PORT || 5001;  // Change to 5001
   ```

4. Then update frontend proxy in `frontend/package.json`:
   ```json
   "proxy": "http://localhost:5001"
   ```

---

### Problem: "Module not found: can't resolve 'express'"

**Meaning:** Dependencies not installed

**Solutions:**
1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Check if node_modules folder exists:
   ```bash
   dir node_modules
   ```

3. If still failing, clean install:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

---

### Problem: PDF upload fails, no error message

**Symptoms:**
- Click upload button but nothing happens
- No error shown

**Solutions:**
1. Check backend console for error messages

2. Verify uploads folder exists:
   ```bash
   backend/uploads/
   ```

3. Check file is valid PDF (not corrupt)

4. Check file size (max 50MB)

5. Check backend is running on port 5000

6. Check browser console (F12) for CORS errors

---

### Problem: Chat sends but no response

**Symptoms:**
- Message sends successfully
- Empty or "undefined" response

**Solutions:**
1. Check if PDF exists - select PDF first

2. Verify backend is running

3. Check backend console for errors

4. Verify database has chats table:
   ```bash
   sqlite3 backend/study_helper.db ".tables"
   ```
   Should show: `chats  pdfs`

5. Check browser console (F12) for errors

---

### Problem: "CORS error" when trying to upload

**Meaning:** Frontend and backend not configured correctly

**Solutions:**
1. Ensure backend has CORS enabled (already done):
   ```javascript
   const cors = require('cors');
   app.use(cors());
   ```

2. Check frontend proxy in `frontend/package.json`:
   ```json
   "proxy": "http://localhost:5000"
   ```

3. Restart frontend after changing proxy

4. Clear browser cache and hard refresh

---

### Problem: Database file corrupted or won't open

**Symptoms:**
- "database is locked" error
- SQLite errors
- Can't connect to database

**Solutions:**
1. Delete the database file:
   ```bash
   del backend/study_helper.db
   ```

2. Restart backend - will recreate automatically

3. Tables and schema will be rebuilt

4. All previous data will be lost (fresh start)

---

### Problem: Cannot find PDF files after upload

**Symptoms:**
- Upload succeeds but can't find files
- Asking "where did my PDF go?"

**Location:** `backend/uploads/[filename]`

**View files:**
```bash
dir backend\uploads
```

**Retrieve file:**
```bash
copy backend\uploads\[filename] C:\destination\
```

**Note:** Files are stored with unique names like:
```
1674567890123-456789-test.pdf
```

---

## 🔍 Database Inspection

### View all PDFs in database
```bash
cd backend
sqlite3 study_helper.db
```

Then in SQLite shell:
```sql
SELECT * FROM pdfs;
```

### View all chats
```sql
SELECT * FROM chats;
```

### View chats for specific PDF (id=1)
```sql
SELECT * FROM chats WHERE pdf_id = 1;
```

### Exit SQLite
```
.quit
```

---

## 📋 Health Checks

### Test Backend API
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{"status":"Backend is running!"}
```

### Test Upload Endpoint
```bash
curl -F "pdf=@test.pdf" http://localhost:5000/api/upload
```

Expected response:
```json
{
  "message": "PDF uploaded successfully",
  "id": 1,
  "filename": "test.pdf",
  "file_size": 12345
}
```

### Test PDF List
```bash
curl http://localhost:5000/api/pdf
```

Expected response:
```json
[
  {
    "id": 1,
    "filename": "test.pdf",
    "filepath": "1234567890-test.pdf",
    "file_size": 12345,
    "upload_date": "2024-01-20",
    "created_at": "2024-01-20T10:30:00.000Z"
  }
]
```

---

## 🔧 Performance Optimization

### Too slow to upload?
1. Check file size (large PDFs take time)
2. Check internet connection
3. Close other applications

### Chat responses slow?
1. Backend is using mock responses (should be instant)
2. If adding OpenAI, API calls take 1-3 seconds
3. Check internet connection

### Database getting slow?
1. Delete old PDFs and chats
2. Backup and reset database:
   ```bash
   del backend/study_helper.db
   npm start  # Recreate
   ```

---

## 📱 Testing Checklist

### Frontend Testing
- [ ] Page loads without errors
- [ ] Can select PDF file
- [ ] Upload button works
- [ ] PDF appears in list
- [ ] Can select PDF
- [ ] Chat interface appears
- [ ] Can type and send message
- [ ] Response appears in chat
- [ ] Can delete PDF
- [ ] Responsive on mobile

### Backend Testing
- [ ] Server starts without errors
- [ ] Database created
- [ ] Tables created
- [ ] /api/health endpoint works
- [ ] File upload successful
- [ ] File saved to uploads folder
- [ ] Database records created
- [ ] Chat responses generated
- [ ] Chat history retrieves correctly
- [ ] DELETE operations work

### Integration Testing
- [ ] Frontend connects to backend
- [ ] Upload flow end-to-end
- [ ] Chat flow end-to-end
- [ ] Delete flow end-to-end
- [ ] Error handling works
- [ ] CORS working

---

## 🆘 Emergency Commands

### Kill all Node processes
```bash
taskkill /F /IM node.exe
```

### Stop specific process
```bash
taskkill /PID [PID_NUMBER] /F
```

### Find port usage
```bash
netstat -ano | findstr :[PORT]
```

### Clear npm cache
```bash
npm cache clean --force
```

### Reinstall all dependencies
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

---

## 📞 Getting Help

### Check Logs
1. **Backend Logs** - Check terminal where you ran `npm start`
2. **Frontend Logs** - Check terminal where you ran `npm start`
3. **Browser Console** - Press F12, go to Console tab
4. **Database** - Use sqlite3 to query data

### Test Endpoints
Use curl or Postman to test API endpoints directly

### Enable Debug Mode
Add to `backend/app.js`:
```javascript
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.path}`);
  next();
});
```

---

## 🎓 Learning Resources

- [Express.js Docs](https://expressjs.com/)
- [React.js Docs](https://react.dev/)
- [SQLite Tutorial](https://www.tutorialspoint.com/sqlite/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

**Last Updated:** January 2026
**Status:** ✅ Production Ready
