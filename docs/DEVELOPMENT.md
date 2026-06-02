# 🛠️ Development Guide

Complete guide for developers working on the Smart Video Learning Tool.

## 📋 Prerequisites

### Required Software

- **Node.js**: v16.x or higher ([Download](https://nodejs.org/))
- **npm**: v7.x or higher (comes with Node.js)
- **Git**: Latest version ([Download](https://git-scm.com/))
- **Code Editor**: VS Code recommended ([Download](https://code.visualstudio.com/))

### Required API Keys

- **OpenAI API Key**: Get from [OpenAI Platform](https://platform.openai.com/)
  - Create account
  - Navigate to API Keys
  - Generate new key
  - Add billing information

---

## 🚀 Quick Start

### 1. Installation

```bash
# Navigate to project directory
cd "learning tool"

# Install dependencies
npm install
```

### 2. Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your API key
# Windows: notepad .env
# Mac/Linux: nano .env
```

Add your OpenAI API key:
```env
OPENAI_API_KEY=sk-your-actual-api-key-here
PORT=3000
NODE_ENV=development
AI_MODEL=gpt-3.5-turbo
```

### 3. Run the Application

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

### 4. Access the Application

Open your browser to:
```
http://localhost:3000
```

---

## 📁 Project Structure

```
learning-tool/
├── src/                          # Backend source code
│   ├── server.js                 # Express server entry point
│   ├── routes/                   # API route definitions
│   │   └── learning.routes.js   # Learning endpoints
│   ├── controllers/              # Request handlers
│   │   └── learning.controller.js
│   ├── services/                 # Business logic
│   │   ├── transcript.service.js # YouTube transcript handling
│   │   └── ai.service.js         # OpenAI integration
│   ├── middleware/               # Express middleware
│   │   ├── validation.js         # Input validation
│   │   └── errorHandler.js       # Error handling
│   └── utils/                    # Utility functions
│       ├── cache.js              # Caching manager
│       └── logger.js             # Logging utility
│
├── public/                       # Frontend files (served statically)
│   ├── index.html                # Main HTML file
│   ├── styles.css                # CSS styling
│   └── script.js                 # Frontend JavaScript
│
├── docs/                         # Documentation
│   ├── README.md                 # Documentation index
│   ├── ARCHITECTURE.md           # System architecture
│   ├── API.md                    # API documentation
│   ├── USER_MANUAL.md            # User guide
│   ├── DEVELOPMENT.md            # This file
│   └── PRESENTATION.md           # Presentation guide
│
├── package.json                  # Node.js dependencies
├── .env.example                  # Environment template
├── .gitignore                    # Git ignore rules
└── README.md                     # Project overview
```

---

## 🔧 Development Workflow

### Making Changes

1. **Create a Feature Branch**
```bash
git checkout -b feature/your-feature-name
```

2. **Make Your Changes**
- Edit relevant files
- Follow code style guidelines
- Add comments for complex logic

3. **Test Your Changes**
```bash
# Run the application
npm run dev

# Test in browser
# Open http://localhost:3000
# Try different scenarios
```

4. **Commit Your Changes**
```bash
git add .
git commit -m "feat: add your feature description"
```

### Commit Message Convention

Use conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Maintenance tasks

---

## 🎨 Code Style Guidelines

### JavaScript

```javascript
// Use ES6+ features
import express from 'express';

// Use const/let, not var
const PORT = 3000;
let currentUser = null;

// Use arrow functions for callbacks
array.map(item => item.value);

// Use async/await for promises
async function fetchData() {
    const result = await apiCall();
    return result;
}

// Use descriptive variable names
const userVideoHistory = [];  // Good
const uvh = [];                 // Bad

// Add JSDoc comments for functions
/**
 * Process YouTube video and generate learning materials
 * @param {string} videoUrl - YouTube video URL
 * @returns {Promise<Object>} - Processing results
 */
async function processVideo(videoUrl) {
    // Implementation
}
```

### CSS

```css
/* Use CSS custom properties for theming */
:root {
    --color-primary: #4F46E5;
}

/* Use BEM-like naming for classes */
.card-header__title {}
.button--primary {}

/* Mobile-first responsive design */
.container {
    width: 100%;
}

@media (min-width: 768px) {
    .container {
        max-width: 1200px;
    }
}
```

### HTML

```html
<!-- Use semantic HTML5 elements -->
<header>
<main>
<section>
<article>
<nav>

<!-- Add ARIA labels for accessibility -->
<button aria-label="Close modal">×</button>

<!-- Use meaningful IDs and classes -->
<div id="summaryContent" class="content-card">
```

---

## 🧪 Testing

### Manual Testing Checklist

#### Frontend Tests
- [ ] Page loads correctly
- [ ] Theme toggle works
- [ ] Input validation
- [ ] Loading state displays
- [ ] Error messages show properly
- [ ] Tab switching works
- [ ] Quiz functionality
- [ ] Copy to clipboard
- [ ] Download feature
- [ ] Mobile responsiveness

#### Backend Tests
- [ ] Server starts without errors
- [ ] Health endpoint responds
- [ ] Valid URL processing
- [ ] Invalid URL handling
- [ ] Transcript extraction
- [ ] AI generation
- [ ] Cache functionality
- [ ] Rate limiting
- [ ] Error handling

### Testing with Different Videos

```javascript
// Test cases
const testVideos = {
    valid: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    noTranscript: 'https://www.youtube.com/watch?v=INVALID',
    shortVideo: '5-minute video URL',
    longVideo: '1-hour video URL'
};
```

### API Testing with cURL

```bash
# Test health endpoint
curl http://localhost:3000/api/health

# Test video processing
curl -X POST http://localhost:3000/api/process \
  -H "Content-Type: application/json" \
  -d '{"videoUrl":"https://www.youtube.com/watch?v=VIDEO_ID"}'
```

---

## 🐛 Debugging

### Enable Debug Logging

```javascript
// In .env file
NODE_ENV=development

// Logs will show in console
[INFO] Processing video: abc123
[DEBUG] Transcript length: 5432
[ERROR] Failed to generate quiz
```

### Common Issues & Solutions

#### Issue: "Cannot find module"
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

#### Issue: "OPENAI_API_KEY not set"
**Solution:**
- Check `.env` file exists
- Verify API key is correct
- Restart server after changing `.env`

#### Issue: Port already in use
**Solution:**
```bash
# Find process using port 3000
# Linux/Mac:
lsof -i :3000
kill -9 <PID>

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in .env
PORT=3001
```

#### Issue: CORS errors
**Solution:**
- Check CORS configuration in `server.js`
- Ensure frontend and backend on same origin
- Clear browser cache

---

## 🔌 Adding New Features

### Example: Add New Endpoint

1. **Create Route**

```javascript
// src/routes/learning.routes.js
router.post('/analyze-playlist', validatePlaylist, analyzePlaylist);
```

2. **Create Controller**

```javascript
// src/controllers/learning.controller.js
export const analyzePlaylist = async (req, res, next) => {
    try {
        const { playlistUrl } = req.body;
        // Implementation
        res.json({ success: true, data: results });
    } catch (error) {
        next(error);
    }
};
```

3. **Add Validation**

```javascript
// src/middleware/validation.js
export const validatePlaylist = (req, res, next) => {
    const { playlistUrl } = req.body;
    if (!playlistUrl) {
        return res.status(400).json({
            success: false,
            error: 'Playlist URL required'
        });
    }
    next();
};
```

4. **Test the Endpoint**

```bash
curl -X POST http://localhost:3000/api/analyze-playlist \
  -H "Content-Type: application/json" \
  -d '{"playlistUrl":"https://www.youtube.com/playlist?list=..."}'
```

---

## 📦 Dependencies Management

### Current Dependencies

```json
{
  "dependencies": {
    "express": "^4.18.2",          // Web framework
    "cors": "^2.8.5",              // CORS handling
    "dotenv": "^16.3.1",           // Environment variables
    "openai": "^4.28.0",           // OpenAI API client
    "youtube-transcript": "^1.0.6", // Transcript fetching
    "node-cache": "^5.1.2",        // In-memory caching
    "express-rate-limit": "^7.1.5" // Rate limiting
  },
  "devDependencies": {
    "nodemon": "^3.0.2"            // Auto-restart in dev
  }
}
```

### Adding New Dependencies

```bash
# Install production dependency
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Update dependencies
npm update

# Check for outdated packages
npm outdated
```

---

## 🌐 Environment Variables

### Available Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `OPENAI_API_KEY` | OpenAI API key | - | Yes |
| `PORT` | Server port | 3000 | No |
| `NODE_ENV` | Environment mode | development | No |
| `AI_MODEL` | OpenAI model | gpt-3.5-turbo | No |
| `AI_TEMPERATURE` | AI creativity | 0.7 | No |
| `MAX_TOKENS` | Max AI response | 2000 | No |
| `CACHE_TTL` | Cache lifetime (sec) | 3600 | No |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 | No |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests | 100 | No |

### Environment-Specific Configs

**.env.development**
```env
NODE_ENV=development
PORT=3000
AI_MODEL=gpt-3.5-turbo
CACHE_TTL=600
```

**.env.production**
```env
NODE_ENV=production
PORT=8080
AI_MODEL=gpt-4
CACHE_TTL=3600
```

---

## 🚀 Deployment

### Preparation

1. **Build Check**
```bash
# Test production mode locally
NODE_ENV=production npm start
```

2. **Environment Variables**
- Set all required variables on hosting platform
- Never commit `.env` to git
- Use platform's secret management

3. **Dependencies**
```bash
# Install production only
npm install --production
```

### Deployment Options

#### Option 1: Traditional VPS (DigitalOcean, AWS EC2)

```bash
# On server
git clone <repository>
cd learning-tool
npm install
cp .env.example .env
# Edit .env with production values
npm start

# Use PM2 for process management
npm install -g pm2
pm2 start src/server.js --name "learning-tool"
pm2 save
pm2 startup
```

#### Option 2: Platform as a Service (Heroku, Railway)

```bash
# Add Procfile
echo "web: node src/server.js" > Procfile

# Deploy
git push heroku main

# Set environment variables
heroku config:set OPENAI_API_KEY=your-key
```

#### Option 3: Containerization (Docker)

```dockerfile
# Dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "src/server.js"]
```

```bash
# Build and run
docker build -t learning-tool .
docker run -p 3000:3000 --env-file .env learning-tool
```

---

## 🔒 Security Best Practices

### 1. API Keys

```javascript
// Never hardcode API keys
const apiKey = process.env.OPENAI_API_KEY; // ✅ Good
const apiKey = 'sk-abc123...'; // ❌ Bad

// Never log API keys
logger.info('API key:', apiKey); // ❌ Bad
```

### 2. Input Validation

```javascript
// Always validate user input
if (!videoUrl || typeof videoUrl !== 'string') {
    return res.status(400).json({ error: 'Invalid input' });
}

// Sanitize URLs
const sanitizedUrl = validator.isURL(videoUrl) ? videoUrl : null;
```

### 3. Rate Limiting

```javascript
// Protect against abuse
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use('/api/', limiter);
```

### 4. Error Handling

```javascript
// Don't expose internal errors
catch (error) {
    logger.error('Internal error:', error);
    res.status(500).json({
        error: 'An error occurred' // Generic message
    });
}
```

---

## 📊 Performance Optimization

### 1. Caching Strategy

```javascript
// Cache expensive operations
const cached = CacheManager.get(videoId);
if (cached) {
    return res.json({ data: cached, cached: true });
}
```

### 2. Parallel Processing

```javascript
// Process in parallel when possible
const [summary, keyPoints, quiz] = await Promise.all([
    generateSummary(transcript),
    generateKeyPoints(transcript),
    generateQuiz(transcript)
]);
```

### 3. Response Optimization

```javascript
// Send only necessary data
res.json({
    success: true,
    data: {
        summary: summary,
        keyPoints: keyPoints,
        // Don't send raw transcript
    }
});
```

---

## 📝 Contributing

### How to Contribute

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Test thoroughly
5. Commit with descriptive messages
6. Push to your fork
7. Create a Pull Request

### Pull Request Guidelines

- Clear description of changes
- Reference related issues
- Include screenshots if UI changes
- Ensure code follows style guide
- All tests pass

---

## 🆘 Support

### Getting Help

1. **Check Documentation**
   - README.md
   - This file
   - API docs

2. **Common Issues**
   - Check error messages
   - Review logs
   - Try debugging steps

3. **Community**
   - GitHub Issues
   - Discussions
   - Stack Overflow

---

## 📚 Additional Resources

### Learning Resources

- [Node.js Documentation](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [OpenAI API Reference](https://platform.openai.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)

### Tools

- [Postman](https://www.postman.com/) - API testing
- [VS Code Extensions](https://marketplace.visualstudio.com/)
  - ESLint
  - Prettier
  - REST Client
  - GitLens

---

**Happy Coding! 🚀**

---

**Last Updated**: February 6, 2026
