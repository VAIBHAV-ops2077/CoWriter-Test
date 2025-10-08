#!/bin/bash

# AI Summarizer Backend Startup Script

echo "🤖 Setting up AI Summarizer Backend..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed."
    exit 1
fi

# Check if pip is installed
if ! command -v pip3 &> /dev/null; then
    echo "❌ pip3 is required but not installed."
    exit 1
fi

# Install Python dependencies
echo "📦 Installing Python dependencies..."
pip3 install -r requirements.txt

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found!"
    echo "📝 Please create a .env file with your GEMINI_API_KEY"
    echo "💡 See .env.example for reference"
    echo ""
    echo "To get a Gemini API key:"
    echo "1. Go to https://aistudio.google.com/app/apikey"
    echo "2. Create a new API key"
    echo "3. Add it to your .env file: GEMINI_API_KEY=your_key_here"
    echo ""
    read -p "Do you want to continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo "🚀 Starting AI Summarizer Backend on http://localhost:5000"
echo "✅ Backend will be available for the frontend to connect to"
echo ""

# Start the Flask application
python3 ai_summarizer_backend.py
