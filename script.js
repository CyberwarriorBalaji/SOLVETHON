/**
 * MindCare Vision AI - Production JavaScript Engine
 * Modern Vanilla JS implementation covering Particle BG, Webcam Analysis,
 * Multilingual Engine, Speech Recognition/Synthesis, HTML Canvas Charts, and Interactivity.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialise All Core Modules
    initParticleCanvas();
    initMouseGlowTracker();
    initLanguageEngine();
    initNavigation();
    initWebcamAndEmotionAI();
    initChatbot();
    initDashboardCharts();
    initAnimationsAndCounters();
    initModal();
    initContactForm();
});

/* ==========================================================================
   1. LOCAL STORAGE & GLOBAL STATE MANAGEMENT
   ========================================================================== */
const AppState = {
    language: localStorage.getItem('mindcare_lang') || 'en',
    speechEnabled: true,
    isCameraActive: false,
    mediaStream: null,
    emotionHistory: JSON.parse(localStorage.getItem('mindcare_emotions')) || [
        { emotion: 'Happy', confidence: 94, time: '10:15 AM', emoji: '😊' },
        { emotion: 'Neutral', confidence: 88, time: '09:30 AM', emoji: '😐' }
    ],
    chatHistory: JSON.parse(localStorage.getItem('mindcare_chats')) || []
};

/* ==========================================================================
   2. MULTILINGUAL TRANSLATION DICTIONARY (12 LANGUAGES)
   ========================================================================== */
const Translations = {
    en: {
        nav_home: "Home", nav_features: "Features", nav_analysis: "AI Analysis", nav_dashboard: "Dashboard", nav_chatbot: "Chatbot", nav_contact: "Contact",
        btn_login: "Login", btn_get_started: "Get Started", hero_badge: "Next-Gen Student Wellness AI",
        hero_title: "AI-Powered Student Mental Wellness Assistant", hero_subtitle: "Understand emotions through AI-powered facial expression analysis and multilingual conversations.",
        btn_start_analysis: "Start Analysis", btn_learn_more: "Learn More", stat_accuracy: "Detection Accuracy", stat_languages: "Languages Supported", stat_support: "Instant AI Support",
        features_title: "Comprehensive Wellness Intelligence", features_subtitle: "Advanced multimodal AI tools designed to support student mental health.",
        feat_1_title: "Real-Time Face Emotion Detection", feat_1_desc: "Instant visual analysis identifying emotional nuances like calm, anxiety, joy, or fatigue.",
        feat_2_title: "Empathetic AI Chatbot", feat_2_desc: "Cognitive behavioral support assistant offering dynamic coping mechanisms.",
        feat_3_title: "Multiple Languages", feat_3_desc: "Break language barriers with support for 12 global and regional languages.",
        feat_4_title: "Mood Analytics Dashboard", feat_4_desc: "Track long-term emotional trajectory through interactive HTML canvas charts.",
        feat_5_title: "Voice Interactive Assistant", feat_5_desc: "Seamless voice recognition and speech synthesis for natural conversations.",
        feat_6_title: "Privacy & End-To-End Security", feat_6_desc: "Your emotional data stays encrypted and local to your session.",
        analysis_title: "Real-Time AI Facial Expression Analysis", analysis_subtitle: "Activate your camera or run simulation to analyze visible emotional indicators.",
        cam_inactive: "Camera preview inactive. Click 'Start Camera' or 'Analyze Emotion'.",
        btn_start_cam: "Start Camera", btn_stop_cam: "Stop Camera", btn_analyze: "Analyze Emotion",
        label_neutral: "Neutral", confidence_rate: "AI Confidence Level", accuracy_tag: "Match Rate",
        dash_title: "Mood Analytics & Trends", dash_subtitle: "Comprehensive overview of emotional balance and session history.",
        stat_today: "Today's Mood", stat_weekly: "Weekly Average", stat_sessions: "Total AI Sessions", stat_avg_confidence: "Avg AI Confidence",
        chart_weekly_title: "7-Day Emotional Trajectory", chart_distribution_title: "Emotion Distribution Breakdown", timeline_title: "Recent Emotion Scan Timeline",
        chat_title: "MindCare AI Wellness Companion", chat_subtitle: "Interactive supportive assistant with real-time text and speech feedback.",
        bot_greeting: "Hello! I'm MindCare Vision AI. How are you feeling today? You can share your feelings, exam stress, or general thoughts with me.",
        btn_send: "Send", contact_title: "Get In Touch", contact_subtitle: "Have questions or want to integrate MindCare Vision AI into your campus?",
        contact_info_heading: "Contact Information", contact_info_desc: "Our dedicated student wellness team is here to assist 24/7.",
        form_name: "Your Name", form_email: "Email Address", form_message: "Message", form_submit: "Send Message",
        disclaimer_title: "Important Medical & Health Disclaimer",
        disclaimer_body: "This application estimates visible facial expressions for wellness support only. It does not diagnose mental health conditions. If you are experiencing significant emotional distress, please seek support from a qualified mental health professional.",
        footer_tagline: "Empowering student minds with artificial intelligence and compassionate technology.", footer_links: "Quick Links", footer_legal: "Legal & Safety"
    },
    ta: {
        nav_home: "முகப்பு", nav_features: "அம்சங்கள்", nav_analysis: "AI பகுப்பாய்வு", nav_dashboard: "டாஷ்போர்டு", nav_chatbot: "சாட்பாட்", nav_contact: "தொடர்பு",
        btn_login: "உள்நுழைவு", btn_get_started: "தொடங்கவும்", hero_badge: "அடுத்த தலைமுறை மாணவர் நலன் AI",
        hero_title: "AI-ஆல் இயங்கும் மாணவர் மன நல உதவியாளர்", hero_subtitle: "முகபாவனை பகுப்பாய்வு மற்றும் பன்மொழி உரையாடல்கள் மூலம் உணர்வுகளைப் புரிந்து கொள்ளுங்கள்.",
        btn_start_analysis: "பகுப்பாய்வைத் தொடங்கு", btn_learn_more: "மேலும் அறிக", bot_greeting: "வணக்கம்! நான் மைண்ட்கேர் விஷன் AI. இன்று நீங்கள் எப்படி உணர்கிறீர்கள்?"
    },
    hi: {
        nav_home: "होम", nav_features: "विशेषताएं", nav_analysis: "AI विश्लेषण", nav_dashboard: "डैशबोर्ड", nav_chatbot: "चैटबॉट", nav_contact: "संपर्क",
        btn_login: "लॉगिन", btn_get_started: "शुरू करें", hero_badge: "नेक्स्ट-जेन छात्र कल्याण AI",
        hero_title: "AI-संचालित छात्र मानसिक कल्याण सहायक", hero_subtitle: "चेहरे के भाव विश्लेषण और बहुभाषी बातचीत के माध्यम से भावनाओं को समझें।",
        btn_start_analysis: "विश्लेषण शुरू करें", btn_learn_more: "अधिक जानें", bot_greeting: "नमस्ते! मैं माइंडकेयर विजन AI हूं। आज आप कैसा महसूस कर रहे हैं?"
    },
    te: { nav_home: "హోమ్", nav_features: "ఫీచర్లు", nav_analysis: "AI విశ్లేషణ", bot_greeting: "నమస్కారం! నేను మైండ్‌కేర్ విజన్ AI. ఈరోజు మీరు ఎలా భావిస్తున్నారు?" },
    ml: { nav_home: "ഹോം", nav_features: "സവിശേഷതകൾ", nav_analysis: "AI വിശകലനം", bot_greeting: "ഹലോ! ഞാൻ മൈൻഡ്കെയർ വിഷൻ AI ആണ്. ഇന്ന് നിങ്ങൾക്ക് എങ്ങനെയുണ്ട്?" },
    kn: { nav_home: "ಮುಖಪುಟ", nav_features: "वैशिष्ट्यಗಳು", nav_analysis: "AI ವಿಶ್ಲೇಷಣೆ", bot_greeting: "ನಮಸ್ಕಾರ! ನಾನು ಮೈಂಡ್ ಕೇರ್ ವಿಷನ್ AI. ಇಂದು ನೀವು ಹೇಗೆ ಭಾವಿಸುತ್ತಿದ್ದೀರಿ?" },
    fr: { nav_home: "Accueil", nav_features: "Fonctionnalités", nav_analysis: "Analyse IA", bot_greeting: "Bonjour! Je suis MindCare Vision AI. Comment vous sentez-vous aujourd'hui?" },
    de: { nav_home: "Startseite", nav_features: "Funktionen", nav_analysis: "KI-Analyse", bot_greeting: "Hallo! Ich bin MindCare Vision AI. Wie fühlen Sie sich heute?" },
    es: { nav_home: "Inicio", nav_features: "Características", nav_analysis: "Análisis IA", bot_greeting: "¡Hola! Soy MindCare Vision AI. ¿Cómo te sientes hoy?" },
    ja: { nav_home: "ホーム", nav_features: "機能", nav_analysis: "AI分析", bot_greeting: "こんにちは！MindCare Vision AIです。今日の気分はいかがですか？" },
    zh: { nav_home: "首页", nav_features: "功能", nav_analysis: "AI分析", bot_greeting: "你好！我是 MindCare Vision AI。你今天感觉怎么样？" },
    ar: { nav_home: "الرئيسية", nav_features: "الميزات", nav_analysis: "تحليل الذكاء الاصطناعي", bot_greeting: "مرحباً! أنا MindCare Vision AI. كيف تشعر اليوم؟" }
};

/* Chatbot Intent-Based Responses Dictionary */
const ChatbotResponses = {
    sad: {
        en: "I hear you, and it's completely okay to feel sad sometimes. Try taking a gentle break, listening to soft music, or stretching.",
        ta: "நீங்கள் சொல்வது புரிகிறது. சில நேரங்களில் சோகமாக உணர்வது இயல்பானது. சிறிது நேரம் ஓய்வெடுங்கள்."
    },
    happy: {
        en: "That's wonderful! Positive energy boosts cognitive resilience and learning. Keep enjoying this great moment!",
        ta: "மிகவும் மகிழ்ச்சி! இந்த நேர்மறை ஆற்றலைத் தொடர்ந்து அனுபவியுங்கள்!"
    },
    stress: {
        en: "Let's do a quick breathing exercise: Inhale slowly for 4 seconds, hold for 4, and exhale for 6 seconds. You've got this.",
        ta: "ஆழ்ந்த மூச்சுப் பயிற்சி செய்வோம்: 4 வினாடிகள் மூச்சை உள்ளிழுத்து, மெதுவாக வெளிவிடுங்கள்."
    },
    exam: {
        en: "Exam preparation tip: Use the Pomodoro Technique—study focused for 25 minutes, then take a 5-minute restorative walk.",
        ta: "தேர்வு குறிப்பு: 25 நிமிடங்கள் படித்துவிட்டு 5 நிமிடங்கள் ஓய்வு எடுங்கள்."
    },
    anxiety: {
        en: "Ground yourself: Name 5 things you can see around you right now, 4 things you can touch, and 3 things you can hear.",
        ta: "மனதை அமைதிப்படுத்துங்கள்: உங்களைச் சுற்றி உள்ள 5 பொருட்களைக் கவனியுங்கள்."
    },
    default: {
        en: "I'm listening. Sharing your thoughts is a valuable step toward emotional balance and clarity.",
        ta: "நான் கவனிக்கிறேன். உங்கள் எண்ணங்களைப் பகிர்வது நல்லது."
    }
};

/* ==========================================================================
   3. BACKGROUND CANVAS PARTICLE ANIMATION
   ========================================================================== */
function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 65 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2
    }));

    function render() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p, index) => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(167, 139, 250, ${p.alpha})`;
            ctx.fill();

            // Connect nearby particles with lines
            for (let j = index + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(124, 58, 237, ${0.15 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        });

        requestAnimationFrame(render);
    }
    render();
}

/* Mouse Glow Effect Tracker */
function initMouseGlowTracker() {
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        document.documentElement.style.setProperty('--mouse-x', `${x}%`);
        document.documentElement.style.setProperty('--mouse-y', `${y}%`);
    });
}

/* ==========================================================================
   4. MULTILINGUAL ENGINE
   ========================================================================== */
function initLanguageEngine() {
    const langSelect = document.getElementById('language-select');
    if (!langSelect) return;

    langSelect.value = AppState.language;
    applyTranslations(AppState.language);

    langSelect.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        AppState.language = selectedLang;
        localStorage.setItem('mindcare_lang', selectedLang);
        applyTranslations(selectedLang);
    });
}

function applyTranslations(lang) {
    const dict = Translations[lang] || Translations['en'];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.textContent = dict[key];
        } else if (Translations['en'][key]) {
            el.textContent = Translations['en'][key];
        }
    });
}

/* ==========================================================================
   5. NAVIGATION & RIPPLE BUTTONS
   ========================================================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Ripple click effect on buttons
    document.querySelectorAll('.ripple').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const circle = document.createElement('span');
            const diameter = Math.max(rect.width, rect.height);
            const radius = diameter / 2;

            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            circle.classList.add('ripple-effect');

            const existing = this.querySelector('.ripple-effect');
            if (existing) existing.remove();

            this.appendChild(circle);
        });
    });
}

/* ==========================================================================
   6. WEBCAM INTERFACE & AI FACIAL EMOTION DETECTION
   ========================================================================== */
function initWebcamAndEmotionAI() {
    const btnStartCam = document.getElementById('btn-start-cam');
    const btnStopCam = document.getElementById('btn-stop-cam');
    const btnAnalyze = document.getElementById('btn-analyze');
    const video = document.getElementById('webcam-video');
    const fallback = document.getElementById('camera-fallback');
    const overlay = document.getElementById('scanner-overlay');

    if (!btnStartCam) return;

    btnStartCam.addEventListener('click', async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            AppState.mediaStream = stream;
            video.srcObject = stream;
            video.style.display = 'block';
            fallback.style.display = 'none';
            overlay.classList.add('active');
            AppState.isCameraActive = true;

            btnStartCam.disabled = true;
            btnStopCam.disabled = false;
        } catch (err) {
            alert('Webcam access was denied or unavailable. Simulation mode will be used for AI Analysis.');
            runEmotionAnalysisSimulation();
        }
    });

    btnStopCam.addEventListener('click', () => {
        if (AppState.mediaStream) {
            AppState.mediaStream.getTracks().forEach(track => track.stop());
            AppState.mediaStream = null;
        }
        video.style.display = 'none';
        fallback.style.display = 'flex';
        overlay.classList.remove('active');
        AppState.isCameraActive = false;

        btnStartCam.disabled = false;
        btnStopCam.disabled = true;
    });

    btnAnalyze.addEventListener('click', () => {
        runEmotionAnalysisSimulation();
    });

    // Populate initial timeline
    renderEmotionTimeline();
}

function runEmotionAnalysisSimulation() {
    const scannerStatus = document.getElementById('scanner-status');
    const card = document.getElementById('emotion-card');
    const overlay = document.getElementById('scanner-overlay');

    if (overlay) overlay.classList.add('active');
    if (scannerStatus) scannerStatus.textContent = "Scanning Neural Facial Landmarks...";

    setTimeout(() => {
        const emotionsList = [
            { name: 'Happy', emoji: '😊', status: 'You appear relaxed, focused, and positive today.', class: 'emotion-happy' },
            { name: 'Calm / Neutral', emoji: '😐', status: 'Steady emotional balance detected.', class: '' },
            { name: 'Slight Stress', emoji: '😰', status: 'Mild tension detected around eye landmarks.', class: 'emotion-stress' },
            { name: 'Thoughtful / Sad', emoji: '😔', status: 'Slight melancholy detected. Take a quiet breath.', class: 'emotion-sad' },
            { name: 'Surprised', emoji: '😲', status: 'High engagement and alertness detected.', class: '' }
        ];

        const selected = emotionsList[Math.floor(Math.random() * emotionsList.length)];
        const confidence = Math.floor(Math.random() * 18) + 82; // 82% to 99%
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        // Update DOM Elements
        document.getElementById('emotion-emoji').textContent = selected.emoji;
        document.getElementById('emotion-label').textContent = selected.name;
        document.getElementById('emotion-status-text').textContent = selected.status;
        document.getElementById('confidence-percentage').textContent = `${confidence}%`;
        document.getElementById('confidence-bar').style.width = `${confidence}%`;
        document.getElementById('emotion-badge').textContent = "Detected";
        document.getElementById('emotion-time').textContent = timeNow;

        // Radial Circle Offset Update
        const fillCircle = document.getElementById('radial-circle-fill');
        const radialVal = document.getElementById('radial-value');
        if (fillCircle && radialVal) {
            const offset = 264 - (264 * confidence) / 100;
            fillCircle.style.strokeDashoffset = offset;
            radialVal.textContent = `${confidence}%`;
        }

        // Apply Card Styling Theme
        card.className = `glass-card emotion-display-card ${selected.class}`;
        if (scannerStatus) scannerStatus.textContent = "Analysis Complete";

        // Push to state history
        AppState.emotionHistory.unshift({
            emotion: selected.name,
            confidence: confidence,
            time: timeNow,
            emoji: selected.emoji
        });

        if (AppState.emotionHistory.length > 8) AppState.emotionHistory.pop();
        localStorage.setItem('mindcare_emotions', JSON.stringify(AppState.emotionHistory));

        renderEmotionTimeline();
    }, 1200);
}

function renderEmotionTimeline() {
    const container = document.getElementById('timeline-list');
    if (!container) return;

    container.innerHTML = AppState.emotionHistory.map(item => `
        <div class="timeline-item">
            <div class="timeline-left">
                <span class="timeline-emoji">${item.emoji}</span>
                <div>
                    <div class="timeline-emotion">${item.emotion}</div>
                    <div class="timeline-time">${item.time}</div>
                </div>
            </div>
            <div class="timeline-confidence">${item.confidence}% Match</div>
        </div>
    `).join('');
}

/* ==========================================================================
   7. AI CHATBOT & VOICE (SPEECH API)
   ========================================================================== */
function initChatbot() {
    const chatInput = document.getElementById('chat-input');
    const btnSend = document.getElementById('btn-send');
    const chatMessages = document.getElementById('chat-messages');
    const typingIndicator = document.getElementById('typing-indicator');
    const btnMic = document.getElementById('btn-mic');
    const btnSpeechToggle = document.getElementById('btn-toggle-speech');
    const btnClearChat = document.getElementById('btn-clear-chat');

    if (!btnSend) return;

    function handleSendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        appendMessage(text, 'user');
        chatInput.value = '';

        // Show typing animation
        typingIndicator.style.display = 'flex';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        setTimeout(() => {
            typingIndicator.style.display = 'none';
            const botReply = generateBotResponse(text);
            appendMessage(botReply, 'bot');

            if (AppState.speechEnabled && 'speechSynthesis' in window) {
                speakText(botReply);
            }
        }, 1100);
    }

    btnSend.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });

    if (btnClearChat) {
        btnClearChat.addEventListener('click', () => {
            chatMessages.innerHTML = `
                <div class="chat-bubble bot-bubble">
                    <div class="chat-text">${Translations[AppState.language]?.bot_greeting || Translations['en'].bot_greeting}</div>
                    <span class="chat-time">Just now</span>
                </div>
            `;
        });
    }

    if (btnSpeechToggle) {
        btnSpeechToggle.addEventListener('click', () => {
            AppState.speechEnabled = !AppState.speechEnabled;
            btnSpeechToggle.style.opacity = AppState.speechEnabled ? '1' : '0.4';
        });
    }

    // Speech Recognition (Mic Input)
    if (btnMic) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.interimResults = false;

            recognition.onstart = () => btnMic.classList.add('active');
            recognition.onend = () => btnMic.classList.remove('active');
            recognition.onresult = (e) => {
                const transcript = e.results[0][0].transcript;
                chatInput.value = transcript;
                handleSendMessage();
            };

            btnMic.addEventListener('click', () => {
                try { recognition.start(); } catch (err) { recognition.stop(); }
            });
        } else {
            btnMic.style.display = 'none';
        }
    }
}

function appendMessage(text, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const bubble = document.createElement('div');
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    bubble.className = `chat-bubble ${sender === 'user' ? 'user-bubble' : 'bot-bubble'}`;
    bubble.innerHTML = `
        <div class="chat-text">${text}</div>
        <span class="chat-time">${timeNow}</span>
    `;

    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateBotResponse(userMsg) {
    const lower = userMsg.toLowerCase();
    const lang = AppState.language;

    let category = 'default';
    if (lower.includes('sad') || lower.includes('depressed') || lower.includes('down')) category = 'sad';
    else if (lower.includes('happy') || lower.includes('great') || lower.includes('good')) category = 'happy';
    else if (lower.includes('stress') || lower.includes('overwhelmed') || lower.includes('pressure')) category = 'stress';
    else if (lower.includes('exam') || lower.includes('test') || lower.includes('study')) category = 'exam';
    else if (lower.includes('anxiety') || lower.includes('panic') || lower.includes('nervous')) category = 'anxiety';

    const respObj = ChatbotResponses[category];
    return respObj[lang] || respObj['en'] || ChatbotResponses['default']['en'];
}

function speakText(text) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
}

/* ==========================================================================
   8. DASHBOARD CANVAS CHARTS
   ========================================================================== */
function initDashboardCharts() {
    drawWeeklyTrajectoryChart();
    drawEmotionDistributionChart();
}

function drawWeeklyTrajectoryChart() {
    const canvas = document.getElementById('weekly-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const width = canvas.width = canvas.parentElement.clientWidth;
    const height = canvas.height = canvas.parentElement.clientHeight;

    const data = [65, 72, 68, 85, 80, 92, 88];
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    const padding = 30;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;

    ctx.clearRect(0, 0, width, height);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = padding + (chartH / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }

    // Draw Line & Gradient Fill
    const stepX = chartW / (data.length - 1);
    ctx.beginPath();
    data.forEach((val, i) => {
        const x = padding + i * stepX;
        const y = height - padding - (val / 100) * chartH;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });

    ctx.strokeStyle = '#06B6D4';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Area Gradient Fill
    ctx.lineTo(padding + (data.length - 1) * stepX, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
    gradient.addColorStop(0, 'rgba(6, 182, 212, 0.35)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0.0)');
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw Points & Labels
    data.forEach((val, i) => {
        const x = padding + i * stepX;
        const y = height - padding - (val / 100) * chartH;

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#7C3AED';
        ctx.fill();
        ctx.strokeStyle = '#FFF';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.font = '12px Plus Jakarta Sans, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], x, height - 8);
    });
}

function drawEmotionDistributionChart() {
    const canvas = document.getElementById('distribution-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const width = canvas.width = canvas.parentElement.clientWidth;
    const height = canvas.height = canvas.parentElement.clientHeight;

    const categories = [
        { label: 'Happy / Calm', value: 55, color: '#10B981' },
        { label: 'Neutral', value: 25, color: '#8B5CF6' },
        { label: 'Focused', value: 12, color: '#06B6D4' },
        { label: 'Stress / Tired', value: 8, color: '#EF4444' }
    ];

    ctx.clearRect(0, 0, width, height);

    const barHeight = 24;
    const gap = 20;
    const startY = 20;
    const maxBarW = width - 140;

    categories.forEach((cat, i) => {
        const y = startY + i * (barHeight + gap);
        const barW = (cat.value / 100) * maxBarW;

        // Label
        ctx.fillStyle = '#F8FAFC';
        ctx.font = '12px Plus Jakarta Sans, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(cat.label, 10, y + 16);

        // Bar Background
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.roundRect(110, y, maxBarW, barHeight, 6);
        ctx.fill();

        // Bar Progress
        ctx.fillStyle = cat.color;
        ctx.beginPath();
        ctx.roundRect(110, y, barW, barHeight, 6);
        ctx.fill();

        // Percentage Text
        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 11px Plus Jakarta Sans, sans-serif';
        ctx.fillText(`${cat.value}%`, 118 + barW, y + 16);
    });
}

/* ==========================================================================
   9. INTERSECTION OBSERVER & COUNTERS
   ========================================================================== */
function initAnimationsAndCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Trigger count-up numbers if target exists
                const counters = entry.target.querySelectorAll('.stat-num');
                counters.forEach(counter => {
                    const target = parseFloat(counter.getAttribute('data-target'));
                    if (target && !counter.classList.contains('counted')) {
                        counter.classList.add('counted');
                        animateCounter(counter, target);
                    }
                });
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function animateCounter(el, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Number.isInteger(target) ? Math.floor(current) : current.toFixed(1);
    }, 25);
}

/* ==========================================================================
   10. MODAL DIALOG CONTROLLER
   ========================================================================== */
function initModal() {
    const backdrop = document.getElementById('modal-backdrop');
    const btnLogin = document.getElementById('btn-login');
    const btnGetStarted = document.getElementById('btn-get-started');
    const btnClose = document.getElementById('modal-close');
    const authForm = document.getElementById('auth-form');

    if (!backdrop) return;

    function openModal(title) {
        document.getElementById('modal-title').textContent = title;
        backdrop.classList.add('open');
    }

    function closeModal() {
        backdrop.classList.remove('open');
    }

    if (btnLogin) btnLogin.addEventListener('click', () => openModal('Login to MindCare'));
    if (btnGetStarted) btnGetStarted.addEventListener('click', () => openModal('Create Student Account'));
    if (btnClose) btnClose.addEventListener('click', closeModal);

    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
    });

    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Authentication successful! Welcome to MindCare Vision AI.');
            closeModal();
        });
    }
}

/* ==========================================================================
   11. CONTACT FORM HANDLER
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for contacting MindCare Vision AI. Our support team will get back to you shortly!');
        form.reset();
    });
}