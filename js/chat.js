// ==========================================
// MindCare - AI Chatbot System
// ==========================================

// Global variables
let currentUser = null;
let userData = null;
let conversationState = {
    currentMood: null,
    questionIndex: 0,
    context: {},
    awaitingResponse: false
};

// Crisis keywords for emergency detection
const CRISIS_KEYWORDS = [
    'suicide', 'suicidal', 'kill myself', 'end my life', 'want to die',
    'self harm', 'self-harm', 'cut myself', 'hurt myself', 
    'no reason to live', 'better off dead', 'hopeless', 'can\'t go on'
];

// Mood responses and follow-up questions
const MOOD_DATA = {
    happy: {
        emoji: '😊',
        response: "That's wonderful! I'm so glad you're feeling happy today! 🌟 What made your day bright?",
        color: '#43E97B'
    },
    stressed: {
        emoji: '😰',
        response: "I hear you. Stress can be really tough to deal with. You're not alone in this. 💙 Want to talk about what's been on your mind?",
        color: '#FFB84D'
    },
    anxious: {
        emoji: '😟',
        response: "Anxiety can feel so overwhelming, and I want you to know that your feelings are valid. Let's take this one step at a time together. 🌸",
        color: '#FF6B6B'
    },
    sad: {
        emoji: '😢',
        response: "I'm sorry you're feeling this way. It's completely okay to feel sad, and I'm here for you. You don't have to face this alone. 💙",
        color: '#7CB9E8'
    },
    tired: {
        emoji: '😴',
        response: "Feeling tired can really affect everything else. Have you been getting enough rest lately? Your well-being matters. 💤",
        color: '#B8A4E8'
    }
};

// Self-identification questions based on mood
const QUESTIONS = {
    stress: [
        {
            question: "On a scale of 1-5, how stressed have you been feeling lately?",
            options: ['1 (Very little)', '2 (A bit)', '3 (Moderate)', '4 (Quite a bit)', '5 (Extremely)'],
            type: 'scale'
        },
        {
            question: "What's been causing you the most stress?",
            options: ['School/Work', 'Relationships', 'Family', 'Health', 'Money', 'Other'],
            type: 'choice'
        }
    ],
    sleep: {
        question: "Have you been sleeping well?",
        options: ['Yes, sleeping fine', 'Sometimes have trouble', 'No, poor sleep'],
        type: 'choice'
    },
    motivation: {
        question: "Do you feel motivated to do things you usually enjoy?",
        options: ['Yes, feeling motivated', 'Sometimes', 'No, not really'],
        type: 'choice'
    },
    focus: {
        question: "How's your focus and concentration been?",
        options: ['Good', 'Okay', 'Struggling'],
        type: 'choice'
    },
    emotions: {
        question: "Have your emotions felt more intense than usual?",
        options: ['Yes', 'Sometimes', 'No'],
        type: 'choice'
    }
};

// Supportive responses based on context
const SUPPORT_RESPONSES = {
    stress_high: "It sounds like you're carrying a lot right now, and that's really valid. Here's something that might help: Try the 4-7-8 breathing technique. Breathe in for 4 seconds, hold for 7, breathe out for 8. Even just 5 minutes of this can make a difference. 🌸",
    
    stress_moderate: "Stress is tough, but you're already taking a positive step by talking about it. Remember to take breaks when you can - even a short walk or some deep breaths can help reset your mind. You've got this! 💪",
    
    anxiety: "Anxiety can make everything feel bigger than it is, but you're doing great by recognizing it. Try this grounding technique: Notice 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. This can help bring you back to the present moment. 🌿",
    
    sadness: "Your feelings are completely valid, and it's okay not to be okay sometimes. Have you thought about talking to someone you trust? A friend, family member, or school counselor? Sometimes sharing can really lighten the burden. You deserve support. 💙",
    
    sleep_poor: "Sleep is so important for your mental and physical health. Try creating a calming bedtime routine: avoid screens an hour before bed, keep your room cool and dark, and try some gentle stretching or reading. Your body and mind need that recharge time. 💤",
    
    low_motivation: "When motivation is low, even small things can feel huge. That's okay. Try breaking tasks into tiny steps - even just doing one small thing is an achievement. Be kind to yourself. You're doing better than you think. 🌟",
    
    focus_poor: "Difficulty concentrating can be frustrating. Try the Pomodoro technique: focus for 25 minutes, then take a 5-minute break. Also, make sure you're staying hydrated and eating regularly - your brain needs fuel! 🧠",
    
    emotions_intense: "Feeling your emotions intensely can be exhausting. It's important to acknowledge them without judgment. Have you tried journaling? Writing down your feelings can help process them. If this continues, talking to a counselor could really help. 📝"
};

// Self-care tips
const SELF_CARE_TIPS = [
    "Try the 4-7-8 breathing technique: Breathe in for 4, hold for 7, breathe out for 8. Repeat 4 times. 🧘‍♀️",
    "Take a 10-minute walk outside if you can. Nature and movement can do wonders for your mood! 🌳",
    "Write down 3 things you're grateful for today, no matter how small. Gratitude shifts perspective. ✨",
    "Listen to calming music or nature sounds. Let yourself just be present with the sounds. 🎵",
    "Reach out to a friend or family member. Even a short chat can lift your spirits. 💬",
    "Do something creative - draw, write, or journal. Express yourself without judgment. 🎨",
    "Drink some water and have a healthy snack. Sometimes our mood is affected by basic needs. 🥤",
    "Practice the 5-4-3-2-1 grounding technique when feeling overwhelmed. It really helps! 🌸"
];

// Initialize chat page
document.addEventListener('DOMContentLoaded', function() {
    initChatPage();
});

function initChatPage() {
    // Check authentication
    const userStr = localStorage.getItem('mindcare_currentUser');
    if (!userStr) {
        window.location.href = 'index.html';
        return;
    }

    currentUser = JSON.parse(userStr);
    loadUserData();
    displayUserInfo();
    loadConversationHistory();

    // Setup message input
    const messageInput = document.getElementById('messageInput');
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Focus on input
    messageInput.focus();
}

// Load user data
function loadUserData() {
    const userKey = `mindcare_data_${currentUser.email}`;
    const dataStr = localStorage.getItem(userKey);
    
    if (dataStr) {
        userData = JSON.parse(dataStr);
    } else {
        // Initialize if doesn't exist
        userData = {
            moods: [],
            conversations: [],
            streak: 0,
            lastCheckin: null,
            preferences: {
                darkMode: false,
                notifications: true
            }
        };
        saveUserData();
    }

    // Update streak
    updateStreak();
}

// Save user data
function saveUserData() {
    const userKey = `mindcare_data_${currentUser.email}`;
    localStorage.setItem(userKey, JSON.stringify(userData));
}

// Display user info in sidebar
function displayUserInfo() {
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userEmail').textContent = currentUser.email;
    document.getElementById('streakCount').textContent = userData.streak;

    // Display last mood
    if (userData.moods.length > 0) {
        const lastMood = userData.moods[userData.moods.length - 1];
        const moodData = MOOD_DATA[lastMood.mood];
        document.getElementById('lastMood').innerHTML = `
            <p>Last: ${moodData.emoji} ${lastMood.mood.charAt(0).toUpperCase() + lastMood.mood.slice(1)}</p>
            <small>${formatDate(lastMood.timestamp)}</small>
        `;
    }
}

// Load conversation history
function loadConversationHistory() {
    if (userData.conversations && userData.conversations.length > 0) {
        // Load recent conversation (last 10 messages)
        const recentMessages = userData.conversations.slice(-10);
        
        // Clear welcome message if loading history
        if (recentMessages.length > 0) {
            document.getElementById('chatMessages').innerHTML = '';
        }

        recentMessages.forEach(msg => {
            if (msg.type === 'user') {
                addUserMessage(msg.text, false);
            } else {
                addAIMessage(msg.text, false);
            }
        });

        // Scroll to bottom
        scrollToBottom();
    }
}

// Select mood from initial buttons
function selectMood(mood) {
    conversationState.currentMood = mood;
    
    // Hide mood buttons
    document.getElementById('initialMoodButtons').style.display = 'none';
    
    // Add user message
    const moodData = MOOD_DATA[mood];
    addUserMessage(`I'm feeling ${mood} ${moodData.emoji}`);
    
    // Save mood
    saveMood(mood);
    
    // AI response
    setTimeout(() => {
        addAIMessage(moodData.response);
        
        // Follow up based on mood
        setTimeout(() => {
            followUpAfterMood(mood);
        }, 1500);
    }, 800);
}

// Quick mood selection from bottom bar
function quickMood(mood) {
    selectMood(mood);
}

// Follow up after mood selection
function followUpAfterMood(mood) {
    if (mood === 'happy') {
        addAIMessage("I'd love to hear what's making you happy! Want to share? Or would you like some tips to keep this positive energy going? 🌟");
    } else {
        // Ask stress level question
        setTimeout(() => {
            askQuestion('stress', 0);
        }, 1000);
    }
}

// Ask a question
function askQuestion(category, index) {
    let questionData;
    
    if (category === 'stress') {
        questionData = QUESTIONS.stress[index];
    } else {
        questionData = QUESTIONS[category];
    }

    if (!questionData) return;

    const optionsHTML = questionData.options.map((option, i) => 
        `<button class="option-btn" onclick="answerQuestion('${category}', ${index}, '${option.replace(/'/g, "\\'")}')">${option}</button>`
    ).join('');

    const messageHTML = `
        <p>${questionData.question}</p>
        <div class="question-options">
            ${optionsHTML}
        </div>
    `;

    addAIMessage(messageHTML);
    conversationState.awaitingResponse = true;
}

// Handle question answer
function answerQuestion(category, index, answer) {
    // Add user response
    addUserMessage(answer);
    
    conversationState.context[category] = answer;
    conversationState.awaitingResponse = false;

    // Provide supportive response
    setTimeout(() => {
        provideSupportiveResponse(category, answer);
    }, 800);
}

// Provide supportive response based on answers
function provideSupportiveResponse(category, answer) {
    let response = '';

    if (category === 'stress') {
        if (answer.includes('4') || answer.includes('5')) {
            response = SUPPORT_RESPONSES.stress_high;
        } else if (answer.includes('3')) {
            response = SUPPORT_RESPONSES.stress_moderate;
        } else {
            response = "I'm glad your stress levels aren't too high right now. Remember to maintain your self-care routines to keep it that way! 🌸";
        }
        
        addAIMessage(response);
        
        // Continue with next question
        setTimeout(() => {
            askQuestion('sleep');
        }, 2000);
        
    } else if (category === 'sleep') {
        if (answer.includes('poor') || answer.includes('trouble')) {
            response = SUPPORT_RESPONSES.sleep_poor;
        } else {
            response = "That's great that you're sleeping well! Good sleep is so important for mental health. Keep it up! 💤";
        }
        
        addAIMessage(response);
        
        setTimeout(() => {
            askQuestion('motivation');
        }, 2000);
        
    } else if (category === 'motivation') {
        if (answer.includes('not really') || answer.includes('Sometimes')) {
            response = SUPPORT_RESPONSES.low_motivation;
        } else {
            response = "I'm happy to hear you're feeling motivated! That's wonderful. Keep nurturing that energy! ✨";
        }
        
        addAIMessage(response);
        
        setTimeout(() => {
            askQuestion('focus');
        }, 2000);
        
    } else if (category === 'focus') {
        if (answer.includes('Struggling')) {
            response = SUPPORT_RESPONSES.focus_poor;
        } else {
            response = "Good focus is valuable! If it ever becomes difficult, remember to take regular breaks and stay hydrated. 🧠";
        }
        
        addAIMessage(response);
        
        setTimeout(() => {
            askQuestion('emotions');
        }, 2000);
        
    } else if (category === 'emotions') {
        if (answer.includes('Yes')) {
            response = SUPPORT_RESPONSES.emotions_intense;
        } else {
            response = "It's good that your emotions feel manageable right now. If they ever feel overwhelming, remember I'm here to listen. 💙";
        }
        
        addAIMessage(response);
        
        // Conclude the assessment
        setTimeout(() => {
            concludeAssessment();
        }, 2000);
    }
}

// Conclude the assessment
function concludeAssessment() {
    const randomTip = SELF_CARE_TIPS[Math.floor(Math.random() * SELF_CARE_TIPS.length)];
    
    addAIMessage("Thank you for sharing with me. Here's a self-care tip for you:");
    
    setTimeout(() => {
        addAIMessage(randomTip);
        
        setTimeout(() => {
            addAIMessage("Remember: I'm not a doctor, but I'm here to support you. 💙 If things feel overwhelming, please consider talking to a school counselor, trusted adult, or mental health professional. Would you like to talk more, or would you like to see some helpful resources?");
        }, 1500);
    }, 1000);
}

// Send message
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    addUserMessage(message);
    input.value = '';

    // Check for crisis keywords
    if (detectCrisis(message)) {
        handleCrisisResponse();
        return;
    }

    // Process message
    setTimeout(() => {
        processUserMessage(message);
    }, 800);
}

// Process user message
function processUserMessage(message) {
    const lowerMessage = message.toLowerCase();

    // Check for common intents
    if (lowerMessage.includes('help') || lowerMessage.includes('resource') || lowerMessage.includes('helpline')) {
        addAIMessage("Of course! Here are some helpful resources:");
        setTimeout(() => {
            addAIMessage("🆘 India Mental Health Helpline: 14416 (24/7)<br>💙 AASRA: 9820466726<br>💚 Vandrevala Foundation: 1860-2662-345<br><br>You can also check out our <a href='resources.html' style='color: white; text-decoration: underline;'>Resources page</a> for more information and self-care tips!");
        }, 1000);
        
    } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
        addAIMessage("You're so welcome! 💙 I'm always here when you need someone to talk to. Take care of yourself!");
        
    } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
        addAIMessage("Take care! Remember, I'm here whenever you need me. You've got this! 💙✨");
        
    } else if (lowerMessage.includes('how are you')) {
        addAIMessage("Thank you for asking! I'm here and ready to support you. 💙 How are YOU doing today? Want to do a quick mood check-in?");
        
    } else if (lowerMessage.includes('sad') || lowerMessage.includes('depressed') || lowerMessage.includes('down')) {
        addAIMessage(SUPPORT_RESPONSES.sadness);
        setTimeout(() => {
            addAIMessage("Would you like to talk about what's making you feel this way? I'm here to listen. 💙");
        }, 1500);
        
    } else if (lowerMessage.includes('stress') || lowerMessage.includes('overwhelm')) {
        addAIMessage(SUPPORT_RESPONSES.stress_high);
        
    } else if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety') || lowerMessage.includes('worried')) {
        addAIMessage(SUPPORT_RESPONSES.anxiety);
        
    } else if (lowerMessage.includes('sleep') || lowerMessage.includes('tired') || lowerMessage.includes('exhausted')) {
        addAIMessage(SUPPORT_RESPONSES.sleep_poor);
        
    } else if (lowerMessage.includes('breathing') || lowerMessage.includes('calm down')) {
        addAIMessage("Let's do some breathing together. 🧘‍♀️<br><br>Try the 4-7-8 technique:<br>1. Breathe IN through your nose for 4 seconds<br>2. HOLD your breath for 7 seconds<br>3. Breathe OUT through your mouth for 8 seconds<br><br>Repeat this 4 times. Take your time. You're doing great! 🌸");
        
    } else {
        // General supportive response
        const responses = [
            "I hear you. Thank you for sharing that with me. Want to tell me more? 💙",
            "That sounds important. I'm here to listen. How does that make you feel?",
            "I appreciate you opening up. Your feelings are valid. What else is on your mind?",
            "Thank you for trusting me with this. Would you like to explore this more, or would you like some coping strategies?"
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addAIMessage(randomResponse);
    }
}

// Detect crisis keywords
function detectCrisis(message) {
    const lowerMessage = message.toLowerCase();
    return CRISIS_KEYWORDS.some(keyword => lowerMessage.includes(keyword));
}

// Handle crisis response
function handleCrisisResponse() {
    // Show emergency notice
    const emergencyNotice = document.getElementById('emergencyNotice');
    emergencyNotice.style.display = 'flex';

    // Add emergency message
    const emergencyHTML = `
        <div class="emergency-message">
            <p><strong>🆘 I'm really worried about you, and I want you to be safe.</strong></p>
            <p>What you're feeling is serious, and you need to talk to someone who can help right now.</p>
            <p><strong>Please reach out immediately:</strong></p>
            <p>☎️ India Mental Health Helpline: <a href="tel:14416" style="color: white; text-decoration: underline;">14416</a> (Call right now)</p>
            <p>☎️ AASRA: <a href="tel:9820466726" style="color: white; text-decoration: underline;">9820466726</a></p>
            <p>☎️ Vandrevala Foundation: <a href="tel:18602662345" style="color: white; text-decoration: underline;">1860-2662-345</a></p>
            <p><strong>Please tell a trusted adult - parent, teacher, or counselor - about how you're feeling right now.</strong></p>
            <p>Your life matters. You deserve help and support. 💙</p>
        </div>
    `;

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-heart"></i>
        </div>
        <div class="message-content emergency-message">
            ${emergencyHTML}
        </div>
    `;

    document.getElementById('chatMessages').appendChild(messageDiv);
    scrollToBottom();

    // Save to conversation
    saveConversation('ai', emergencyHTML);
}

// Add user message
function addUserMessage(text, save = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="message-content">
            <p>${text}</p>
        </div>
    `;

    document.getElementById('chatMessages').appendChild(messageDiv);
    scrollToBottom();

    if (save) {
        saveConversation('user', text);
    }
}

// Add AI message
function addAIMessage(text, save = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-heart"></i>
        </div>
        <div class="message-content">
            ${text}
        </div>
    `;

    document.getElementById('chatMessages').appendChild(messageDiv);
    scrollToBottom();

    if (save) {
        saveConversation('ai', text);
    }
}

// Save conversation
function saveConversation(type, text) {
    userData.conversations.push({
        type: type,
        text: text,
        timestamp: new Date().toISOString()
    });

    // Keep only last 50 messages
    if (userData.conversations.length > 50) {
        userData.conversations = userData.conversations.slice(-50);
    }

    saveUserData();
}

// Save mood
function saveMood(mood) {
    const moodEntry = {
        mood: mood,
        timestamp: new Date().toISOString()
    };

    userData.moods.push(moodEntry);
    userData.lastCheckin = new Date().toISOString();

    saveUserData();
    updateStreak();
    displayUserInfo();
}

// Update streak
function updateStreak() {
    if (!userData.lastCheckin) {
        userData.streak = 0;
        return;
    }

    const lastCheckin = new Date(userData.lastCheckin);
    const today = new Date();
    const diffTime = Math.abs(today - lastCheckin);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
        userData.streak += 1;
    } else if (diffDays > 1) {
        userData.streak = 1;
    }

    saveUserData();
}

// Clear chat
function clearChat() {
    if (confirm('Start a new conversation? This will clear the current chat.')) {
        document.getElementById('chatMessages').innerHTML = '';
        
        // Add welcome message
        const welcomeHTML = `
            <div class="message ai-message welcome-message">
                <div class="message-avatar">
                    <i class="fas fa-heart"></i>
                </div>
                <div class="message-content">
                    <p>Hi! I'm MindCare, your mental health buddy 💙</p>
                    <p>I'm here to listen and support you. Remember, I'm not a doctor, but I'm here to support you.</p>
                    <p><strong>How are you feeling today?</strong></p>
                    <div class="mood-buttons" id="initialMoodButtons">
                        <button class="mood-btn" data-mood="happy" onclick="selectMood('happy')">
                            😊 Happy
                        </button>
                        <button class="mood-btn" data-mood="stressed" onclick="selectMood('stressed')">
                            😰 Stressed
                        </button>
                        <button class="mood-btn" data-mood="anxious" onclick="selectMood('anxious')">
                            😟 Anxious
                        </button>
                        <button class="mood-btn" data-mood="sad" onclick="selectMood('sad')">
                            😢 Sad
                        </button>
                        <button class="mood-btn" data-mood="tired" onclick="selectMood('tired')">
                            😴 Tired
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('chatMessages').innerHTML = welcomeHTML;
        
        // Clear conversation history
        userData.conversations = [];
        saveUserData();
        
        // Reset state
        conversationState = {
            currentMood: null,
            questionIndex: 0,
            context: {},
            awaitingResponse: false
        };
    }
}

// Export chat
function exportChat() {
    if (userData.conversations.length === 0) {
        alert('No conversation to export yet. Start chatting with MindCare!');
        return;
    }

    let exportText = `MindCare Conversation Export\n`;
    exportText += `User: ${currentUser.name} (${currentUser.email})\n`;
    exportText += `Date: ${new Date().toLocaleString()}\n`;
    exportText += `\n${'='.repeat(50)}\n\n`;

    userData.conversations.forEach(msg => {
        const sender = msg.type === 'user' ? 'You' : 'MindCare';
        const time = new Date(msg.timestamp).toLocaleTimeString();
        // Strip HTML tags for export
        const text = msg.text.replace(/<[^>]*>/g, '');
        exportText += `[${time}] ${sender}: ${text}\n\n`;
    });

    exportText += `${'='.repeat(50)}\n`;
    exportText += `\nDisclaimer: MindCare provides emotional support, not medical diagnosis or treatment.\n`;
    exportText += `If you're in crisis, please call: India Mental Health Helpline 14416\n`;

    // Create download
    const blob = new Blob([exportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MindCare_Chat_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert('Chat exported successfully! You can share this with a counselor if needed.');
}

// Scroll to bottom
function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        return 'Today';
    } else if (diffDays === 1) {
        return 'Yesterday';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else {
        return date.toLocaleDateString();
    }
}
