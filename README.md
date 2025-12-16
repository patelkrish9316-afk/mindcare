# MindCare - Mental Health AI Buddy 💙

**Project ID:** PID069  
**Category:** Student Academic Project  
**Purpose:** Mental Health Support & Emotional Wellness  

## 🌟 Project Overview

**MindCare** is an AI-powered mental health companion designed to provide emotional support, mood tracking, and guidance for individuals seeking mental wellness resources. This compassionate chatbot helps users identify their emotional states, offers supportive responses, and encourages professional help-seeking when needed.

### ⚠️ Important Disclaimer

**MindCare IS:**
- ✅ A supportive companion for emotional well-being
- ✅ A tool for self-reflection and mood tracking
- ✅ A resource guide for mental health information
- ✅ An encouragement system for seeking professional help

**MindCare IS NOT:**
- ❌ A replacement for professional mental health care
- ❌ A diagnostic tool for mental health conditions
- ❌ A source of medical advice or treatment
- ❌ A prescription service for medications
- ❌ An emergency response service

**Always consult qualified mental health professionals for diagnosis, treatment, and emergency situations.**

---

## 🎯 Core Features

### ✨ Currently Implemented Features

#### 1. **Authentication System**
- ✅ User registration and login
- ✅ Secure password management
- ✅ Session persistence with localStorage
- ✅ "Remember Me" functionality
- ✅ User profile management

**Entry Points:**
- `index.html` - Login/Signup page
- Auto-redirect to chat after successful authentication

#### 2. **AI Chatbot Conversation System**
- ✅ Mood check-in with 5 emotional states:
  - 😊 Happy
  - 😰 Stressed
  - 😟 Anxious
  - 😢 Sad
  - 😴 Tired
- ✅ Context-aware responses based on mood selection
- ✅ Self-identification questions about:
  - Stress levels (1-5 scale)
  - Sleep quality
  - Motivation levels
  - Focus and concentration
  - Emotional intensity
- ✅ Supportive AI responses with validation
- ✅ Self-care tips and coping strategies
- ✅ Conversational flow with progressive questioning

**Entry Points:**
- `chat.html` - Main chat interface
- Quick mood selection bar for fast check-ins
- Text input for open conversation

#### 3. **Crisis Detection & Emergency Response**
- ✅ Real-time keyword monitoring for crisis situations
- ✅ Automatic detection of:
  - Self-harm mentions
  - Suicidal ideation
  - Extreme distress indicators
- ✅ Immediate emergency helpline display
- ✅ Urgent call-to-action messaging
- ✅ India mental health helplines:
  - 14416 (India Mental Health Helpline)
  - 9820466726 (AASRA)
  - 1860-2662-345 (Vandrevala Foundation)
  - 9152987821 (iCall)

**Entry Points:**
- Triggered automatically in chat when crisis keywords detected
- Emergency notice banner appears with helpline numbers

#### 4. **Mood Analytics Dashboard**
- ✅ Statistics cards showing:
  - Check-in streak counter
  - Total mood check-ins
  - Dominant mood identification
  - Last check-in timestamp
- ✅ Interactive Charts (Chart.js):
  - **Weekly Mood Trends** - Line chart showing 7-day emotional patterns
  - **Mood Distribution** - Doughnut chart breaking down mood percentages
- ✅ Monthly mood calendar with emoji indicators
- ✅ Personalized insights based on mood patterns
- ✅ Streak tracking for consistent check-ins

**Entry Points:**
- `dashboard.html` - Analytics and insights page

#### 5. **Mental Health Resources**
- ✅ Emergency helplines section with prominent display
- ✅ Self-care tips library:
  - Breathing exercises (4-7-8 technique)
  - Grounding techniques (5-4-3-2-1)
  - Nature connection guidance
  - Journaling prompts
  - Sleep hygiene tips
  - Creative expression ideas
- ✅ Professional help guidance
- ✅ External mental health resource links
- ✅ When to seek professional help indicators

**Entry Points:**
- `resources.html` - Comprehensive resources page
- Direct links from chat conversations

#### 6. **Additional Features**
- ✅ Dark mode toggle for nighttime use
- ✅ Responsive mobile-first design
- ✅ Conversation history export (downloadable .txt)
- ✅ New conversation starter
- ✅ Privacy-focused local data storage
- ✅ Smooth animations and transitions
- ✅ Calming UI with soft color palette

**Entry Points:**
- Dark mode: Available in sidebar on all pages
- Export chat: Top bar of chat interface
- New conversation: Top bar of chat interface

---

## 🏗️ Project Structure

```
MindCare/
├── index.html              # Login/Signup page
├── chat.html               # Main chat interface
├── dashboard.html          # Mood analytics dashboard
├── resources.html          # Mental health resources
├── about.html              # Project information
├── css/
│   └── style.css          # Main stylesheet (31KB+)
├── js/
│   ├── auth.js            # Authentication logic
│   ├── chat.js            # Chatbot AI & conversation flow
│   ├── dashboard.js       # Analytics & Chart.js integration
│   └── app.js             # Common utilities & functions
└── README.md              # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server or database setup required
- No API keys needed

### Installation

1. **Download/Clone the project**
   ```bash
   git clone [repository-url]
   cd MindCare
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local web server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js http-server
     npx http-server
     ```

3. **Create an account**
   - Click "Sign Up" on the landing page
   - Fill in your details
   - Start chatting with MindCare!

### First Use

1. **Registration**: Create your account with email and password
2. **Login**: Access your personalized dashboard
3. **Chat**: Start with a mood check-in
4. **Track**: View your mood patterns in the dashboard
5. **Explore**: Browse mental health resources

---

## 💻 Technical Implementation

### Technology Stack

**Frontend:**
- HTML5 (Semantic markup)
- CSS3 (Custom properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+)

**Libraries (CDN):**
- [Chart.js](https://www.chartjs.org/) - Data visualization
- [Font Awesome](https://fontawesome.com/) - Icons
- [Google Fonts (Poppins)](https://fonts.google.com/) - Typography

**Data Storage:**
- localStorage - Client-side data persistence
- No backend or database required

### Key Technical Features

#### 1. **Pattern-Based Conversation System**
```javascript
// Mood detection and response mapping
const MOOD_DATA = {
    happy: { emoji: '😊', response: '...', color: '#43E97B' },
    stressed: { emoji: '😰', response: '...', color: '#FFB84D' },
    // ... other moods
};
```

#### 2. **Crisis Keyword Detection**
```javascript
const CRISIS_KEYWORDS = [
    'suicide', 'self harm', 'want to die', 'hopeless', ...
];
// Real-time monitoring with immediate emergency response
```

#### 3. **localStorage Data Structure**
```javascript
{
    "mindcare_currentUser": { email, name, loginTime },
    "mindcare_users": [ { id, name, email, password, createdAt } ],
    "mindcare_data_{email}": {
        moods: [ { mood, timestamp } ],
        conversations: [ { type, text, timestamp } ],
        streak: number,
        lastCheckin: timestamp,
        preferences: { darkMode: boolean }
    }
}
```

#### 4. **Mood Scoring Algorithm**
```javascript
// 1-5 scale for trend analysis
getMoodScore(mood) {
    const scores = {
        sad: 1, anxious: 2, tired: 2,
        stressed: 3, happy: 5
    };
    return scores[mood] || 3;
}
```

### Conversation Flow

```
User Login → Welcome Message → Mood Selection
    ↓
Mood Response → Stress Level Question → Sleep Question
    ↓
Motivation Question → Focus Question → Emotions Question
    ↓
Self-Care Tip → Professional Help Encouragement
    ↓
Open Conversation (Context-aware responses)
```

---

## 🎨 Design & UX

### Color Palette

```css
--primary: #B8A4E8        /* Soft lavender */
--secondary: #7CB9E8       /* Calming blue */
--background: #F7F5F9      /* Soft cream */
--accent: #FFB5A7          /* Warm peach */
--success: #43E97B         /* Fresh green */
--warning: #FFB84D         /* Gentle orange */
--danger: #FF6B6B          /* Soft red */
```

### Design Principles

1. **Calming Colors**: Soft pastels to reduce anxiety
2. **Ample Whitespace**: Reduce visual clutter
3. **Rounded Corners**: Friendly, approachable feel (12-20px radius)
4. **Smooth Animations**: Gentle transitions (0.3s ease)
5. **Clear Typography**: Readable Poppins font (16-18px body)
6. **Accessible Contrasts**: WCAG AA compliant
7. **Mobile-First**: Responsive breakpoints (480px, 768px, 968px)

### User Experience Features

- **Progressive Disclosure**: Information revealed gradually
- **Instant Feedback**: Visual confirmations for all actions
- **Consistent Navigation**: Same sidebar across all pages
- **Error Prevention**: Validation before form submission
- **Privacy Assurance**: Clear disclaimers and data information

---

## 📊 Features by Page

### 1. Login/Signup (`index.html`)
- Tabbed interface (Login/Signup)
- Password visibility toggle
- Form validation
- Auto-login after signup
- Floating shape animations

### 2. Chat Interface (`chat.html`)
- AI buddy avatar with heart icon
- Mood selection buttons
- Quick mood bar (bottom)
- Real-time message display
- Crisis detection system
- Export conversation feature
- Clear chat option

### 3. Dashboard (`dashboard.html`)
- 4 statistics cards
- Weekly mood trend line chart
- Mood distribution doughnut chart
- Monthly mood calendar
- Personalized insights
- Streak tracking

### 4. Resources (`resources.html`)
- Emergency helplines section
- Self-care tips grid
- Grounding techniques
- Professional help guidance
- External resource links

### 5. About (`about.html`)
- Project overview
- Purpose & features
- Methodology explanation
- Disclaimers & limitations
- Privacy policy
- Future enhancements
- Academic project information

---

## 🔒 Privacy & Data Security

### Data Storage Policy

1. **Local Storage Only**: All data stored in browser localStorage
2. **No Cloud Sync**: Data never leaves your device
3. **User Control**: Clear browser data to remove all information
4. **No Tracking**: No analytics or user tracking
5. **Export Option**: Download your conversation history anytime

### Data Stored

- User credentials (email, password - stored locally)
- Mood check-in history
- Conversation transcripts (last 50 messages)
- User preferences (dark mode, etc.)

### Security Notes

⚠️ **Important**: This is a student project using localStorage. For production use:
- Implement proper backend authentication
- Use secure password hashing (bcrypt, Argon2)
- HTTPS encryption for all communications
- Database with proper security measures
- Session management with tokens

---

## 🎓 Academic Project Context

### Project Objectives

1. ✅ Raise mental health awareness among students
2. ✅ Provide accessible emotional support tools
3. ✅ Demonstrate conversational AI capabilities
4. ✅ Implement crisis detection systems
5. ✅ Create data visualization for self-awareness
6. ✅ Build responsive web applications

### Learning Outcomes

- Frontend web development (HTML, CSS, JavaScript)
- User experience (UX) design principles
- Data visualization with Chart.js
- localStorage API for data persistence
- Responsive design implementation
- Crisis intervention system design
- Mental health resource curation

### Limitations (Student Project)

1. **Pattern Matching**: Uses keyword-based responses, not advanced NLP/ML
2. **Limited Context**: Cannot maintain deep conversation context
3. **No Real AI**: Pre-programmed responses, not machine learning
4. **Local Storage**: Data not synchronized across devices
5. **No Professional Review**: Not clinically validated
6. **English Only**: No multi-language support (yet)

---

## 🚧 Known Issues & Future Enhancements

### Known Issues
- None currently reported

### Planned Future Enhancements

#### Phase 2 (Future Development)
- [ ] Integration with actual NLP/ML models
- [ ] Multi-language support (Hindi, regional languages)
- [ ] Voice interaction capability
- [ ] Guided meditation audio
- [ ] Mood journaling with rich text
- [ ] Community support forum
- [ ] Professional therapist connection
- [ ] Mobile app (React Native/Flutter)
- [ ] Backend with proper database
- [ ] Push notifications for check-in reminders
- [ ] Progress reports (PDF export)
- [ ] Integration with wearables (heart rate, sleep tracking)

#### Feature Requests Welcome
- Open for suggestions from users and evaluators
- Contact through project submission channels

---

## 📱 Browser Compatibility

**Tested & Working:**
- ✅ Chrome 90+ (Recommended)
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

**Requirements:**
- JavaScript enabled
- localStorage enabled
- Cookies not required

---

## 🤝 Contributing (Academic Context)

This is a student academic project (PID069). For educational purposes:

1. **Students**: Feel free to learn from the code
2. **Educators**: Use as teaching material with attribution
3. **Researchers**: Cite in academic work if helpful

**Attribution Required:**
```
MindCare - Mental Health AI Buddy (PID069)
Student Academic Project
[Year] - Mental Health Support Application
```

---

## 📞 Emergency Contacts

**If you or someone you know is in crisis:**

🆘 **India Mental Health Helplines:**
- **14416** - India Mental Health Helpline (24/7)
- **9820466726** - AASRA (24/7)
- **1860-2662-345** - Vandrevala Foundation
- **9152987821** - iCall (Mon-Sat, 8 AM - 10 PM)

**International:**
- Search "mental health helpline [your country]"
- Contact local emergency services (911, 112, etc.)

---

## 📄 License & Usage

**Academic Project License:**
- Free to use for educational purposes
- Attribution required for academic use
- Not for commercial use without permission
- Open for learning and improvement

---

## 🙏 Acknowledgments

**Mental Health Resources:**
- National Institute of Mental Health and Neurosciences (NIMHANS)
- World Health Organization (WHO) Mental Health
- AASRA Suicide Prevention
- Vandrevala Foundation

**Technical Resources:**
- Chart.js for visualization
- Font Awesome for icons
- Google Fonts for typography
- MDN Web Docs for reference

**Inspiration:**
- Mental health awareness movements
- Student wellness initiatives
- Crisis intervention best practices

---

## 📧 Project Information

**Project ID:** PID069  
**Project Title:** MindCare - Mental Health AI Buddy  
**Category:** Student Academic Project  
**Focus Area:** Mental Health & Emotional Wellness  
**Technology:** Web-based Application (HTML/CSS/JavaScript)  

**Development Status:** ✅ Complete & Functional  
**Last Updated:** 2024  

---

## ⚡ Quick Start Guide

### For First-Time Users:

1. **Open** `index.html` in your browser
2. **Sign Up** with your name, email, and password
3. **Select** your current mood to start
4. **Answer** the supportive questions MindCare asks
5. **Explore** your dashboard to see mood trends
6. **Access** resources for self-care tips and helplines

### For Evaluators/Teachers:

1. Test all features systematically
2. Check crisis detection by typing keywords
3. Review dashboard analytics with sample data
4. Verify responsive design on mobile devices
5. Examine code quality and documentation
6. Test dark mode and export features

---

## 💙 Remember

**You are not alone.** Mental health matters. If MindCare helps even one person feel heard, validated, or encouraged to seek help, this project has fulfilled its purpose.

**Take care of yourself. Reach out when you need support. You matter.** 💙

---

*"Mental health is not a destination, but a process. It's about how you drive, not where you're going."* - Noam Shpancer

---

**End of Documentation**

For questions or feedback about this academic project, please contact through official project submission channels.
