# 🏥 Project Ashwini — AI Health Co-Pilot

> An AI-powered full-stack MERN web application that helps patients understand medical reports, decode prescriptions, explore human anatomy, and get plain-language health information — powered by Google Gemini.

---

## ✨ Features

| Module | Description |
|---|---|
| 🔬 **Report Analyzer** | Upload lab reports, ECGs, kidney scans, or imaging. Get AI-powered plain-language summaries, criticality scores, and medical term dictionaries. |
| 💊 **Prescription Analyzer** | Upload or type prescriptions. Extract medicines, dosages, risk levels, side-effect warnings, and alternative suggestions. |
| 🫀 **Anatomy Module** | Interactive SVG human body. Click organs to explore related medical tests, common diseases, and symptoms in English, Hindi, or Telugu. |
| 🤖 **AI Health Assistant** | Chat with Ashwini (powered by Gemini). Ask any health/biology question. Never provides diagnoses — always includes appropriate medical disclaimers. |
| 📁 **Analysis History** | All report and prescription analyses stored in MongoDB. Searchable, filterable, deletable. |

---

## 🛠️ Tech Stack

**Frontend**
- React 18 + Vite
- Tailwind CSS (custom design tokens)
- React Router v6
- Axios
- Lucide React icons

**Backend**
- Node.js + Express.js
- Google Gemini 1.5 Flash API (`@google/generative-ai`)
- Multer (image upload — in-memory buffer for Gemini)
- Mongoose + MongoDB

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Google Gemini API key ([get one here](https://aistudio.google.com/app/apikey))

---

### 1. Clone & Install

```bash
git clone https://github.com/your-username/project-ashwini.git
cd project-ashwini
```

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ../frontend
npm install
```

---

### 2. Configure Environment

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/project-ashwini
GROQ_API_KEY=your_actual_groq_api_key_here
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

If you already have `GEMINI_API_KEY` set, the backend will also accept that as an alias.

---

### 3. Run the App

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server running on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# App running on http://localhost:5173
```

---

## 📁 Project Structure

```
project-ashwini/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── reportController.js   # Report analysis logic
│   │   ├── prescriptionController.js
│   │   ├── chatController.js     # Chat session management
│   │   └── historyController.js  # CRUD for analysis history
│   ├── middleware/
│   │   ├── errorHandler.js       # Global error handling
│   │   └── upload.js             # Multer config (memory storage)
│   ├── models/
│   │   ├── Analysis.js           # Report + prescription schema
│   │   └── ChatHistory.js        # Chat session schema
│   ├── routes/
│   │   ├── reportRoutes.js
│   │   ├── prescriptionRoutes.js
│   │   ├── chatRoutes.js
│   │   └── historyRoutes.js
│   ├── services/
│   │   └── geminiService.js      # All Gemini prompts & API calls
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx
    │   │   ├── Header.jsx          # ECG pulse animation
    │   │   ├── DragDropUpload.jsx
    │   │   ├── CriticalityBadge.jsx
    │   │   └── LoadingSpinner.jsx
    │   ├── context/
    │   │   └── ThemeContext.jsx    # Dark/Light mode
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── ReportAnalyzer.jsx  # Core feature
    │   │   ├── PrescriptionAnalyzer.jsx
    │   │   ├── AnatomyModule.jsx   # Interactive SVG body
    │   │   ├── AIAssistant.jsx     # Chat interface
    │   │   └── History.jsx
    │   ├── utils/
    │   │   └── api.js              # Axios API layer
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 📡 REST API Reference

### Report Analyzer
```
POST /api/report/analyze
Content-Type: multipart/form-data

Fields:
  reportType   string   "Lab Report" | "ECG" | "Kidney Report" | "Imaging" | "Other"
  reportImage  file     PNG / JPG / WEBP (optional if textContent provided)
  textContent  string   Raw report text (optional if image provided)
```

### Prescription Analyzer
```
POST /api/prescription/analyze
Content-Type: multipart/form-data

Fields:
  prescriptionImage  file    PNG / JPG / WEBP (optional)
  textContent        string  Prescription text (optional)
```

### AI Chat
```
POST /api/chat
Content-Type: application/json

Body:
  { message: string, sessionId: string, history: [{role, content}] }
```

### History
```
GET    /api/history?type=report&page=1&limit=20
GET    /api/history/:id
DELETE /api/history/:id
DELETE /api/history/all/clear
```

### Health Check
```
GET /api/health
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--bg`       | `#050D18` | Page background |
| `--card`     | `#0F2035` | Card surfaces |
| `--primary`  | `#00C9A7` | Teal accent, CTAs |
| `--secondary`| `#3D9CF5` | Blue secondary accent |
| `--danger`   | `#EF4444` | High criticality, errors |
| `--warning`  | `#F59E0B` | Medium risk, alerts |
| `--success`  | `#10B981` | Low risk, normal values |

---

## ⚠️ Medical Disclaimer

Project Ashwini is an **educational AI tool**. All analyses and chat responses are for **informational purposes only** and do not constitute medical advice, diagnosis, or treatment recommendations. Always consult a qualified healthcare professional for medical decisions.

---

## 📄 License

MIT © 2025 Project Ashwini
