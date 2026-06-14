"""
SoilVision AI — Flask API Server
Handles image upload and soil classification requests.
"""

import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from soil_classifier import classify_soil

app = Flask(__name__)
CORS(app)

# Upload folder
UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "uploads")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp", "bmp"}


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "SoilVision AI Classifier"})


@app.route("/analyze", methods=["POST"])
def analyze():
    if "image" not in request.files:
        return jsonify({"success": False, "error": "No image file provided"}), 400

    file = request.files["image"]
    if file.filename == "":
        return jsonify({"success": False, "error": "No file selected"}), 400

    if not allowed_file(file.filename):
        return jsonify({"success": False, "error": "Invalid file type. Use PNG, JPG, JPEG, WEBP, or BMP"}), 400

    # Save uploaded file
    filename = f"soil_{os.urandom(8).hex()}.{file.filename.rsplit('.', 1)[1].lower()}"
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)

    try:
        # Run classification
        result = classify_soil(filepath)

        # Clean up
        if os.path.exists(filepath):
            os.remove(filepath)

        if result["success"]:
            return jsonify(result)
        else:
            return jsonify(result), 500

    except Exception as e:
        # Clean up on error
        if os.path.exists(filepath):
            os.remove(filepath)
        return jsonify({"success": False, "error": str(e)}), 500


if __name__ == "__main__":
    print("[SoilVision AI] Classifier running on port 5001")
    app.run(host="0.0.0.0", port=5001, debug=True)
