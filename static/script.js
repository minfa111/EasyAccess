// ===================================
// EASYACCESS - MULTILINGUAL ASSISTANT
// ===================================

let currentLanguage = "en-IN";
let currentResponse = "Hello! How can I help you today?";
let selectedService = "";
let editingApplicationId = null;
let recognition = null;

// ===================================
// LANGUAGE TRANSLATIONS
// ===================================

const translations = {
    "en-IN": {
        welcome: "Welcome to EasyAccess!",
        description: "Access essential services easily using your language.",
        listening: "Listening... Please speak.",
        success: "Application submitted successfully!",
        error: "Something went wrong. Please try again.",
        notFound: "Application not found.",
        updated: "Application updated successfully!",
        services: {
            health: "Healthcare",
            education: "Education",
            government: "Government Services",
            banking: "Banking",
            public: "Public Services",
            rural: "Rural Services"
        }
    },

    "ml-IN": {
        welcome: "EasyAccess ലേക്ക് സ്വാഗതം!",
        description: "നിങ്ങളുടെ ഭാഷയിൽ സേവനങ്ങൾ എളുപ്പത്തിൽ ഉപയോഗിക്കാം.",
        listening: "ശ്രദ്ധിക്കുന്നു... സംസാരിക്കുക.",
        success: "അപേക്ഷ വിജയകരമായി സമർപ്പിച്ചു!",
        error: "ഒരു പ്രശ്നമുണ്ടായി. വീണ്ടും ശ്രമിക്കുക.",
        notFound: "അപേക്ഷ കണ്ടെത്താനായില്ല.",
        updated: "അപേക്ഷ വിജയകരമായി പുതുക്കി!",
        services: {
            health: "ആരോഗ്യ സേവനങ്ങൾ",
            education: "വിദ്യാഭ്യാസം",
            government: "സർക്കാർ സേവനങ്ങൾ",
            banking: "ബാങ്കിംഗ്",
            public: "പൊതു സേവനങ്ങൾ",
            rural: "ഗ്രാമീണ സേവനങ്ങൾ"
        }
    },

    "ta-IN": {
        welcome: "EasyAccess க்கு வரவேற்கிறோம்!",
        description: "உங்கள் மொழியில் சேவைகளை எளிதாகப் பெறுங்கள்.",
        listening: "கேட்கிறது... பேசுங்கள்.",
        success: "விண்ணப்பம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!",
        error: "பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.",
        notFound: "விண்ணப்பம் கிடைக்கவில்லை.",
        updated: "விண்ணப்பம் வெற்றிகரமாக புதுப்பிக்கப்பட்டது!",
        services: {
            health: "சுகாதார சேவைகள்",
            education: "கல்வி",
            government: "அரசு சேவைகள்",
            banking: "வங்கி சேவைகள்",
            public: "பொது சேவைகள்",
            rural: "கிராமப்புற சேவைகள்"
        }
    },

    "hi-IN": {
        welcome: "EasyAccess में आपका स्वागत है!",
        description: "अपनी भाषा में सेवाओं का आसानी से उपयोग करें।",
        listening: "सुन रहा है... कृपया बोलें।",
        success: "आवेदन सफलतापूर्वक जमा किया गया!",
        error: "कुछ गलत हुआ। कृपया फिर से प्रयास करें।",
        notFound: "आवेदन नहीं मिला।",
        updated: "आवेदन सफलतापूर्वक अपडेट किया गया!",
        services: {
            health: "स्वास्थ्य सेवाएं",
            education: "शिक्षा",
            government: "सरकारी सेवाएं",
            banking: "बैंकिंग",
            public: "सार्वजनिक सेवाएं",
            rural: "ग्रामीण सेवाएं"
        }
    },

    "te-IN": {
        welcome: "EasyAccess కు స్వాగతం!",
        description: "మీ భాషలో సేవలను సులభంగా పొందండి.",
        listening: "వింటున్నాను... మాట్లాడండి.",
        success: "దరఖాస్తు విజయవంతంగా సమర్పించబడింది!",
        error: "లోపం జరిగింది. మళ్లీ ప్రయత్నించండి.",
        notFound: "దరఖాస్తు కనుగొనబడలేదు.",
        updated: "దరఖాస్తు విజయవంతంగా నవీకరించబడింది!",
        services: {
            health: "ఆరోగ్య సేవలు",
            education: "విద్య",
            government: "ప్రభుత్వ సేవలు",
            banking: "బ్యాంకింగ్",
            public: "ప్రజా సేవలు",
            rural: "గ్రామీణ సేవలు"
        }
    },

    "kn-IN": {
        welcome: "EasyAccess ಗೆ ಸ್ವಾಗತ!",
        description: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಸೇವೆಗಳನ್ನು ಸುಲಭವಾಗಿ ಪಡೆಯಿರಿ.",
        listening: "ಕೇಳುತ್ತಿದೆ... ಮಾತನಾಡಿ.",
        success: "ಅರ್ಜಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
        error: "ದೋಷ ಸಂಭವಿಸಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        notFound: "ಅರ್ಜಿ ಕಂಡುಬಂದಿಲ್ಲ.",
        updated: "ಅರ್ಜಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
        services: {
            health: "ಆರೋಗ್ಯ ಸೇವೆಗಳು",
            education: "ಶಿಕ್ಷಣ",
            government: "ಸರ್ಕಾರಿ ಸೇವೆಗಳು",
            banking: "ಬ್ಯಾಂಕಿಂಗ್",
            public: "ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು",
            rural: "ಗ್ರಾಮೀಣ ಸೇವೆಗಳು"
        }
    }
};


// ===================================
// SERVICE FORM FIELDS
// ===================================

const serviceFields = {
    health: [
        ["name", "Full Name"],
        ["age", "Age"],
        ["phone", "Phone Number"],
        ["address", "Address"],
        ["health_issue", "Health Issue"]
    ],

    education: [
        ["name", "Full Name"],
        ["age", "Age"],
        ["phone", "Phone Number"],
        ["email", "Email"],
        ["course", "Course"]
    ],

    government: [
        ["name", "Full Name"],
        ["phone", "Phone Number"],
        ["address", "Address"],
        ["certificate", "Certificate Required"]
    ],

    banking: [
        ["name", "Full Name"],
        ["phone", "Phone Number"],
        ["bank_name", "Bank Name"],
        ["request", "Banking Request"]
    ],

    public: [
        ["name", "Full Name"],
        ["phone", "Phone Number"],
        ["address", "Address"],
        ["request", "Public Service Request"]
    ],

    rural: [
        ["name", "Full Name"],
        ["phone", "Phone Number"],
        ["village", "Village Name"],
        ["issue", "Your Issue"]
    ]
};


// ===================================
// LANGUAGE CHANGE
// ===================================

function changeLanguage() {

    currentLanguage = document.getElementById("language").value;

    const lang = translations[currentLanguage];

    document.getElementById("welcomeTitle").textContent =
        lang.welcome;

    document.getElementById("welcomeText").textContent =
        lang.description;

    document.querySelectorAll("[data-service]").forEach(button => {

        const service = button.dataset.service;

        button.textContent = lang.services[service];
    });

    document.getElementById("response").textContent =
        currentResponse;
}


// ===================================
// TEXT TO SPEECH
// ===================================

function speakText(text, onEnd) {

    if (!("speechSynthesis" in window)) {
        alert("Speech is not supported in this browser.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = currentLanguage;
    speech.rate = 0.9;

    if (onEnd) {
        speech.onend = onEnd;
    }

    window.speechSynthesis.speak(speech);
}


function speakResponse() {

    currentResponse =
        document.getElementById("response").textContent;

    speakText(currentResponse);
}


// ===================================
// VOICE RECOGNITION
// ===================================

function createRecognition() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice recognition is not supported. Please use Chrome.");
        return null;
    }

    const rec = new SpeechRecognition();

    rec.lang = currentLanguage;
    rec.continuous = false;
    rec.interimResults = false;

    return rec;
}


// ===================================
// CASUAL VOICE ASSISTANT
// ===================================

function startListening() {

    recognition = createRecognition();

    if (!recognition) return;

    const response = document.getElementById("response");

    response.textContent =
        translations[currentLanguage].listening;

    recognition.onresult = function(event) {

        const userText =
            event.results[0][0].transcript.toLowerCase();

        let answer = "";

        if (
            userText.includes("hello") ||
            userText.includes("hi") ||
            userText.includes("ഹലോ")
        ) {
            answer = "Hello! Welcome to EasyAccess. How can I help you?";
        }

        else if (
            userText.includes("thank") ||
            userText.includes("നന്ദി")
        ) {
            answer = "You're welcome! Happy to help you.";
        }

        else if (
            userText.includes("name") ||
            userText.includes("നിന്റെ പേര്")
        ) {
            answer = "My name is EasyAccess Assistant.";
        }

        else if (
            userText.includes("service") ||
            userText.includes("സേവനം")
        ) {
            answer = "We provide healthcare, education, government, banking, public and rural services.";
        }

        else if (
            userText.includes("help") ||
            userText.includes("സഹായം")
        ) {
            answer = "I can help you access services and fill application forms using your voice.";
        }

        else {
            answer = "I heard you say: " + userText +
                ". Please tell me how I can help you with EasyAccess.";
        }

        currentResponse = answer;
        response.textContent = answer;

        speakText(answer);
    };

    recognition.onerror = function() {
        response.textContent = "Voice recognition failed. Please try again.";
    };

    recognition.start();
}


// ===================================
// OPEN SERVICE
// ===================================

function openService(service) {

    selectedService = service;
    editingApplicationId = null;

    const section = document.getElementById("serviceSection");
    const title = document.getElementById("serviceTitle");
    const fields = document.getElementById("formFields");

    title.textContent =
        translations[currentLanguage].services[service];

    fields.innerHTML = "";

    document.getElementById("formMessage").textContent = "";

    document.getElementById("submitButton").textContent =
        "Submit Application";

    serviceFields[service].forEach(field => {

        const key = field[0];
        const label = field[1];

        const group = document.createElement("div");
        group.className = "form-group";

        const labelElement = document.createElement("label");
        labelElement.textContent = label;
        labelElement.htmlFor = "field_" + key;

        const input = document.createElement("input");
        input.id = "field_" + key;
        input.name = key;
        input.placeholder = "Enter " + label;
        input.required = true;

        if (key === "age") {
            input.type = "number";
        } else if (key === "email") {
            input.type = "email";
        } else if (key === "phone") {
            input.type = "tel";
            input.maxLength = 10;
        } else {
            input.type = "text";
        }

        const mic = document.createElement("button");
        mic.type = "button";
        mic.className = "field-mic";
        mic.textContent = "🎤";
        mic.title = "Speak " + label;

        mic.onclick = function() {
            listenToSingleField(input);
        };

        group.appendChild(labelElement);
        group.appendChild(input);
        group.appendChild(mic);

        fields.appendChild(group);
    });

    section.hidden = false;

    section.scrollIntoView({
        behavior: "smooth"
    });
}


// ===================================
// EDIT BEFORE SUBMISSION
// ===================================

function enableEditing() {

    document.querySelectorAll("#formFields input").forEach(input => {
        input.disabled = false;
    });

    document.getElementById("formMessage").textContent =
        "You can now edit your application details.";
}


// ===================================
// LISTEN TO ONE FORM FIELD
// ===================================

function listenToSingleField(input) {

    const rec = createRecognition();

    if (!rec) return;

    document.getElementById("voiceStatus").textContent =
        "Listening for " + input.placeholder;

    rec.onresult = function(event) {

        input.value = event.results[0][0].transcript;

        document.getElementById("voiceStatus").textContent =
            input.placeholder + " filled successfully.";

    };

    rec.onerror = function() {
        document.getElementById("voiceStatus").textContent =
            "Could not recognize your voice. Please try again.";
    };

    rec.start();
}


// ===================================
// FILL COMPLETE FORM USING VOICE
// ===================================

function startFormListening() {

    const inputs = Array.from(
        document.querySelectorAll("#formFields input")
    );

    if (inputs.length === 0) return;

    let currentIndex = 0;

    function listenNext() {

        if (currentIndex >= inputs.length) {

            document.getElementById("voiceStatus").textContent =
                "All fields completed! Please check your details.";

            speakText("All fields completed. Please check your details.");
            return;
        }

        const input = inputs[currentIndex];

        const prompt = "Please tell me your " +
            input.placeholder;

        document.getElementById("voiceStatus").textContent =
            prompt;

        speakText(prompt, function() {

            const rec = createRecognition();

            if (!rec) return;

            rec.onresult = function(event) {

                input.value = event.results[0][0].transcript;

                currentIndex++;

                listenNext();
            };

            rec.onerror = function() {

                document.getElementById("voiceStatus").textContent =
                    "Could not hear you. Please click Fill Form by Voice again.";
            };

            rec.start();
        });
    }

    listenNext();
}


// ===================================
// GET FORM DETAILS
// ===================================

function getFormDetails() {

    const details = {};

    document.querySelectorAll("#formFields input").forEach(input => {
        details[input.name] = input.value;
    });

    return details;
}


// ===================================
// SUBMIT OR UPDATE APPLICATION
// ===================================

document.getElementById("serviceForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const details = getFormDetails();

        const message = document.getElementById("formMessage");

        const submitButton =
            document.getElementById("submitButton");

        if (!this.reportValidity()) return;

        const payload = {
            service: selectedService,
            language: currentLanguage,
            details: details
        };

        submitButton.disabled = true;

        try {

            let response;

            if (editingApplicationId) {

                response = await fetch(
                    "/edit/" + encodeURIComponent(editingApplicationId),
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(payload)
                    }
                );

            } else {

                response = await fetch("/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                });

            }

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Request failed.");
            }

            if (!editingApplicationId) {

                editingApplicationId = result.application_id;

                message.textContent =
                    result.message + " Your Application ID is: " +
                    result.application_id;

            } else {

                message.textContent = result.message;
            }

            currentResponse = message.textContent;

            speakText(currentResponse);

        } catch (error) {

            message.textContent = error.message ||
                translations[currentLanguage].error;

        } finally {

            submitButton.disabled = false;

        }
    }
);


// ===================================
// FIND EXISTING APPLICATION
// ===================================

async function loadApplication() {

    const id = document.getElementById("applicationId").value.trim();

    const message = document.getElementById("editMessage");

    const area = document.getElementById("editApplicationArea");

    const savedDetails =
        document.getElementById("savedApplicationDetails");

    if (!id) {
        message.textContent = "Please enter your Application ID.";
        return;
    }

    try {

        const response = await fetch(
            "/application/" + encodeURIComponent(id)
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message);
        }

        const application = result.application;

        selectedService = application.service;
        editingApplicationId = application.application_id;

        savedDetails.innerHTML = "";

        Object.entries(application.details).forEach(([key, value]) => {

            const group = document.createElement("div");
            group.className = "form-group";

            const label = document.createElement("label");
            label.textContent = key.replace(/_/g, " ");

            const input = document.createElement("input");
            input.name = key;
            input.value = value;
            input.dataset.field = key;
            input.required = true;

            group.appendChild(label);
            group.appendChild(input);

            savedDetails.appendChild(group);
        });

        area.hidden = false;

        message.textContent =
            "Application found! You can edit the details.";

    } catch (error) {

        area.hidden = true;

        message.textContent =
            error.message || "Unable to find application.";

    }
}


// ===================================
// SAVE EDITED APPLICATION
// ===================================

async function saveEditedApplication() {

    if (!editingApplicationId) {
        document.getElementById("editMessage").textContent =
            "Please find an application first.";
        return;
    }

    const details = {};

    document.querySelectorAll(
        "#savedApplicationDetails input"
    ).forEach(input => {
        details[input.name] = input.value;
    });

    const message = document.getElementById("editMessage");

    try {

        const response = await fetch(
            "/edit/" + encodeURIComponent(editingApplicationId),
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    details: details,
                    language: currentLanguage
                })
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message);
        }

        message.textContent = result.message;

        currentResponse = result.message;

        speakText(result.message);

    } catch (error) {

        message.textContent =
            error.message || "Unable to update application.";

    }
}


// ===================================
// START EASYACCESS
// ===================================

changeLanguage();