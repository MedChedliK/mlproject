# Flask application file
# Add your Flask app code here

from flask import Flask, request, jsonify, render_template
import joblib
import numpy as np

app = Flask(__name__)

# Load models - Updated to use best_classifier and best_regressor
model_obj1 = joblib.load("models/best_classifier_model.pkl")
model_obj2 = joblib.load("models/best_regressor_model.pkl")


@app.route("/")
def home():
    return render_template("home.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/predict")
def predict():
    return render_template("predict.html")


@app.route("/predict/objective1", methods=["POST"])
def predict_obj1():
    try:
        data = request.json
        features = np.array(data["features"]).reshape(1, -1)
        prediction = model_obj1.predict(features)
        return jsonify({"prediction": prediction.tolist()})
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@app.route("/predict/objective2", methods=["POST"])
def predict_obj2():
    try:
        data = request.json
        features = np.array(data["features"]).reshape(1, -1)
        prediction = model_obj2.predict(features)
        return jsonify({"prediction": prediction.tolist()})
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@app.route("/api/models")
def get_models():
    """Get information about available models"""
    return jsonify({
        "models": [
            {
                "id": 1,
                "name": "Student Performance",
                "type": "Classification",
                "features": 26,
                "status": "Active"
            },
            {
                "id": 2,
                "name": "Advanced Analytics",
                "type": "Regression",
                "features": 6,
                "status": "Active"
            }
        ]
    })


@app.route("/api/status")
def get_status():
    """Get system status"""
    return jsonify({
        "status": "active",
        "uptime": "99.9%",
        "models_active": 2,
        "response_time": "45ms"
    })


if __name__ == "__main__":
    app.run(debug=True)
