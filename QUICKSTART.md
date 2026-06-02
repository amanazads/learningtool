# 🚀 Quick Start Guide

Get the Smart Video Learning Tool running in 5 minutes!

## ⚡ Fast Setup

### Step 1: Install Dependencies (1 minute)

```bash
cd "learning tool"
npm install
```

### Step 2: Configure API Key (1 minute)

```bash
# Copy the environment template
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:
```env
OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Don't have an API key?** Get one at [platform.openai.com](https://platform.openai.com/)

### Step 3: Start the Server (30 seconds)

```bash
npm start
```

### Step 4: Open in Browser (30 seconds)

Navigate to: **http://localhost:3000**

### Step 5: Test It! (2 minutes)

1. Paste a YouTube URL (try: `https://www.youtube.com/watch?v=aircAruvnKk`)
2. Click "Generate Learning Package"
3. Wait 10 seconds
4. Explore Summary, Key Points, and Quiz!

---

## ✅ Verification Checklist

- [ ] Server shows: "🎓 Smart Video Learning Tool - Server Running"
- [ ] Browser opens to localhost:3000
- [ ] Homepage displays correctly
- [ ] Can enter YouTube URL
- [ ] Processing completes successfully
- [ ] Results display in tabs

---

## 🐛 Quick Troubleshooting

### "Cannot find module" error
```bash
rm -rf node_modules
npm install
```

### "OPENAI_API_KEY not found" warning
- Check `.env` file exists in root directory
- Verify API key starts with `sk-`
- Restart the server

### Port 3000 already in use
```bash
# Change port in .env
PORT=3001
```

### Processing fails
- Ensure video has captions/subtitles
- Try a different video
- Check internet connection
- Verify API key is active

---

## 📚 Next Steps

Once running:
1. Read the [User Manual](docs/USER_MANUAL.md) for features
2. Review [Architecture](docs/ARCHITECTURE.md) to understand the system
3. Check [API Documentation](docs/API.md) for integration
4. See [Development Guide](docs/DEVELOPMENT.md) for customization

---

## 🎯 Test Videos

Try these educational videos:
- Khan Academy: Math, Science
- Crash Course: History, Philosophy  
- MIT OpenCourseWare: Computer Science
- TED-Ed: Various topics

**Requirements:** Video must have captions/subtitles enabled.

---

## 🆘 Still Stuck?

1. Check all steps completed
2. Restart the server: `Ctrl+C` then `npm start`
3. Review error messages carefully
4. Check [DEVELOPMENT.md](docs/DEVELOPMENT.md) for detailed troubleshooting

---

## 🎉 Success!

If you see results, congratulations! You're ready to:
- Process educational videos
- Generate study materials
- Take AI-powered quizzes
- Save time learning!

---

**Need Help?** See full documentation in `/docs/` folder.

**Last Updated**: February 6, 2026
