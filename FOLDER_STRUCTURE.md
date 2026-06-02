# Smart Video Learning Tool

This project is now organized with separate frontend and backend folders.

## Project Structure

```
learning tool/
├── backend/               # Backend API server
│   ├── src/
│   │   ├── server.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── .env              # Environment variables
│   ├── package.json      # Backend dependencies
│   └── node_modules/
│
├── frontend/             # Frontend static files
│   ├── index.html
│   ├── script.js
│   └── styles.css
│
├── docs/                 # Documentation
└── package.json         # Root package.json with scripts
```

## Installation

### Install Backend Dependencies

```bash
npm run install:backend
```

Or manually:
```bash
cd backend
npm install
```

## Running the Application

### Option 1: Run Backend Only (Serves Frontend Too)

From the root directory:
```bash
npm run dev
```

Or from backend directory:
```bash
cd backend
npm run dev
```

The server will start on **http://localhost:3000** and serve both the API and frontend files.

### Option 2: Run Frontend Separately (Optional)

If you want to run the frontend on a separate port:
```bash
npm run frontend
```

This will start a simple HTTP server on **http://localhost:8080**

## Environment Variables

The backend requires a `.env` file in the `backend/` directory:

```env
# Google Gemini API Configuration
GEMINI_API_KEY=your-api-key-here

PORT=3000
NODE_ENV=development

# AI Model Configuration
AI_MODEL=gemini-1.5-flash-latest
AI_TEMPERATURE=0.7
MAX_TOKENS=2000

CACHE_TTL=3600

RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## API Endpoints

The backend API is available at:
- **Base URL**: http://localhost:3000/api
- **Process YouTube**: POST /api/process-youtube
- **Process Transcript**: POST /api/process-transcript

## Development

- Backend uses **nodemon** for auto-restart on file changes
- Frontend can be served by the backend or run independently
- All API calls should go to http://localhost:3000/api

## Notes

- The backend serves the frontend static files automatically
- The .env file is located in the backend/ directory
- Node modules are in the backend/ directory
