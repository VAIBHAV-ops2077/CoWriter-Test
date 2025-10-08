import os
import json
import google.generativeai as genai
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# --- Configuration ---
# Configure the Gemini API with your key
try:
    genai.configure(api_key=os.environ["GEMINI_API_KEY"])
except KeyError:
    # This error will be raised if the GEMINI_API_KEY is not set
    raise ValueError("GEMINI_API_KEY not found. Please set it in your .env file.")

# Create the Flask application instance
app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# --- Helper Function for Prompt Generation ---
def create_prompt(notes, output_format):
    """Generates a specific prompt for the Gemini API based on the desired format."""
    if output_format == "flashcards":
        prompt_text = f"""
        You are an expert study assistant. Your task is to summarize the following text into a series of flashcards.
        Each flashcard must have a 'front' (a question or a term) and a 'back' (the answer or definition).
        Return the output as a valid JSON object with a single key 'flashcards', which holds a list of these card objects.

        Here is the text to summarize:
        ---
        {notes}
        ---
        """
    elif output_format == "testimonials":
        prompt_text = f"""
        You are an AI content analyzer. Transform the following text into 5 detailed analysis testimonials.
        Each testimonial should represent a different aspect of AI analysis (like content analysis, keyword extraction, suggestions, tone analysis, next steps).
        
        Return the output as a valid JSON object with a single key 'testimonials', which holds a list of testimonial objects.
        Each testimonial object should have:
        - id: sequential number (1-5)
        - initials: 2-letter abbreviation for the analysis type (like "AI", "KW", "SG", "TC", "NE")
        - name: descriptive name for this analysis type
        - role: the role/function of this analysis engine
        - quote: detailed analysis insight based on the provided text (2-3 sentences)
        - tags: array of 1-2 tag objects with 'text' and 'type' ('featured' or 'default')
        - stats: array of 2 stat objects with 'text' field describing metrics or insights
        - avatarGradient: a CSS linear-gradient string with colors

        Analyze this text and provide insights:
        ---
        {notes}
        ---
        """
    elif output_format == "points":
        prompt_text = f"""
        You are an expert study assistant. Your task is to distill the following text into a list of concise, easy-to-understand key points.
        Return the output as a valid JSON object with a single key 'points', which holds a list of strings.

        Here is the text to summarize:
        ---
        {notes}
        ---
        """
    else:
        # Fallback for an invalid format
        prompt_text = f"Summarize the following text: {notes}"
        
    return prompt_text


# --- API Endpoint ---
@app.route("/summarize", methods=["POST"])
def summarize_notes():
    """
    API endpoint to summarize notes into flashcards, testimonials, or points.
    Expects a JSON payload with 'notes' and 'format' ('flashcards', 'testimonials', or 'points').
    """
    # 1. Get data from the request
    data = request.get_json()
    if not data or "notes" not in data or "format" not in data:
        return jsonify({"error": "Missing 'notes' or 'format' in request body"}), 400

    notes = data["notes"]
    output_format = data["format"].lower() # Convert to lowercase for consistency

    if output_format not in ["flashcards", "testimonials", "points"]:
        return jsonify({"error": "Invalid format. Choose 'flashcards', 'testimonials', or 'points'"}), 400

    try:
        # 2. Configure and initialize the Gemini model
        model = genai.GenerativeModel(
            model_name="gemini-1.5-flash",
            generation_config={"response_mime_type": "application/json"} # Specify JSON output
        )
        
        # 3. Create the prompt and call the API
        prompt = create_prompt(notes, output_format)
        response = model.generate_content(prompt)
        
        # 4. Parse the response and send it back
        # The API response text should be a valid JSON string
        result = json.loads(response.text)
        
        return jsonify(result), 200

    except Exception as e:
        # Handle potential errors from the API or JSON parsing
        print(f"An error occurred: {e}")
        return jsonify({"error": "Failed to process the request."}), 500


# --- Health Check Endpoint ---
@app.route("/health", methods=["GET"])
def health_check():
    """Simple health check endpoint."""
    return jsonify({"status": "healthy", "message": "AI Summarizer API is running"}), 200


# --- Run the Application ---
if __name__ == "__main__":
    # Runs the Flask app on localhost, port 5000
    app.run(debug=True, port=5000)
