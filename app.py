from flask import Flask, render_template, request, jsonify
import json
import os
import uuid

app = Flask(__name__)

DATA_FILE = "applications.json"


# Load saved applications
def load_applications():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r") as file:
            return json.load(file)
    return {}


# Save applications
def save_applications(applications):
    with open(DATA_FILE, "w") as file:
        json.dump(applications, file, indent=4)


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Submit a new application
@app.route("/submit", methods=["POST"])
def submit():
    data = request.get_json()

    if not data:
        return jsonify({
            "success": False,
            "message": "No application details received."
        }), 400

    applications = load_applications()

    application_id = str(uuid.uuid4())[:8]

    application = {
        "application_id": application_id,
        "service": data.get("service", ""),
        "language": data.get("language", ""),
        "details": data.get("details", {})
    }

    applications[application_id] = application
    save_applications(applications)

    print("New application:", application)

    return jsonify({
        "success": True,
        "application_id": application_id,
        "message": "Application submitted successfully!"
    })


# View an existing application
@app.route("/application/<application_id>", methods=["GET"])
def view_application(application_id):
    applications = load_applications()

    if application_id not in applications:
        return jsonify({
            "success": False,
            "message": "Application not found."
        }), 404

    return jsonify({
        "success": True,
        "application": applications[application_id]
    })


# Edit an already submitted application
@app.route("/edit/<application_id>", methods=["PUT"])
def edit_application(application_id):
    applications = load_applications()

    if application_id not in applications:
        return jsonify({
            "success": False,
            "message": "Application not found."
        }), 404

    data = request.get_json()

    if not data:
        return jsonify({
            "success": False,
            "message": "No updated details received."
        }), 400

    applications[application_id]["details"] = data.get(
        "details",
        applications[application_id]["details"]
    )

    applications[application_id]["language"] = data.get(
        "language",
        applications[application_id]["language"]
    )

    save_applications(applications)

    print("Application updated:", applications[application_id])

    return jsonify({
        "success": True,
        "message": "Application updated successfully!"
    })


if __name__ == "__main__":
    app.run(debug=True)