# AI Summarizer Backend Integration

This document explains how to set up and use the AI backend integration for generating dynamic testimonials in the Glass Testimonial Swiper.

## 🚀 Quick Setup

### 1. Get Google Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create a new API key
3. Copy the API key

### 2. Create Environment File
Create a `.env` file in the project root:
```bash
GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Start the Backend
```bash
# Option 1: Use the startup script
./start_backend.sh

# Option 2: Manual setup
pip3 install -r requirements.txt
python3 ai_summarizer_backend.py
```

### 4. Start the Frontend
```bash
npm run dev
```

## 🎯 How It Works

1. **User types content** in the collaborative note editor
2. **Clicks "AI Summarize"** button
3. **Frontend sends content** to backend API at `http://localhost:5000/summarize`
4. **Gemini AI analyzes** the content and generates 5 testimonial-style insights
5. **Glass testimonial swiper** displays the AI-generated analysis

## 📁 Backend Files

- `ai_summarizer_backend.py` - Flask server with Gemini AI integration
- `requirements.txt` - Python dependencies
- `start_backend.sh` - Startup script
- `.env.example` - Environment variables template

## 🔧 API Endpoints

### POST /summarize
Analyzes text and returns testimonial-style insights.

**Request:**
```json
{
  "notes": "Your text content here",
  "format": "testimonials"
}
```

**Response:**
```json
{
  "testimonials": [
    {
      "id": 1,
      "initials": "AI",
      "name": "Content Analysis",
      "role": "AI Content Analyzer",
      "quote": "Analysis insight...",
      "tags": [{"text": "Analysis", "type": "featured"}],
      "stats": [{"text": "5 key points", "icon": "Zap"}],
      "avatarGradient": "linear-gradient(...)"
    }
  ]
}
```

### GET /health
Health check endpoint.

## 🎨 Frontend Integration

The `AISummaryPage` component:
- Shows loading spinner while fetching AI analysis
- Displays error messages if backend is unavailable
- Falls back to default testimonials if needed
- Converts backend response to frontend testimonial format

## 🔍 Testing

1. Start both backend (`./start_backend.sh`) and frontend (`npm run dev`)
2. Go to `http://localhost:3001/prompt`
3. Type some content in the editor
4. Click "AI Summarize"
5. See real AI-generated testimonials in the glass swiper!

## 📊 Supported Analysis Types

The AI generates testimonials for:
- **Content Analysis** - Overall content insights
- **Keyword Extraction** - Key topics and themes
- **Writing Suggestions** - Improvement recommendations
- **Tone Analysis** - Writing style and clarity
- **Next Steps** - Actionable recommendations

## 🛠 Troubleshooting

**Backend not starting?**
- Check Python 3 is installed: `python3 --version`
- Install dependencies: `pip3 install -r requirements.txt`
- Verify API key in `.env` file

**Frontend not connecting?**
- Ensure backend is running on `http://localhost:5000`
- Check browser console for CORS errors
- Verify Flask-CORS is installed

**API key issues?**
- Get a new key from [Google AI Studio](https://aistudio.google.com/app/apikey)
- Ensure `.env` file format: `GEMINI_API_KEY=your_key`
- No spaces around the `=` sign

## 🎯 Features

✅ Real-time AI analysis of note content  
✅ Dynamic testimonial generation  
✅ Fallback to default testimonials  
✅ Loading and error states  
✅ Glass morphism UI effects  
✅ Drag-to-navigate testimonials  
✅ Responsive design  

Enjoy your AI-powered glass testimonial swiper! 🌟
