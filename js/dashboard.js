// ==========================================
// MindCare - Dashboard & Analytics
// ==========================================

let currentUser = null;
let userData = null;
let moodTrendChart = null;
let moodDistributionChart = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initDashboard();
});

function initDashboard() {
    // Check authentication
    const userStr = localStorage.getItem('mindcare_currentUser');
    if (!userStr) {
        window.location.href = 'index.html';
        return;
    }

    currentUser = JSON.parse(userStr);
    loadUserData();
    displayUserInfo();
    updateStats();
    createCharts();
    createMoodCalendar();
    generateInsights();
}

// Load user data
function loadUserData() {
    const userKey = `mindcare_data_${currentUser.email}`;
    const dataStr = localStorage.getItem(userKey);
    
    if (dataStr) {
        userData = JSON.parse(dataStr);
    } else {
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
    }
}

// Display user info
function displayUserInfo() {
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userEmail').textContent = currentUser.email;
}

// Update statistics
function updateStats() {
    // Streak
    document.getElementById('streakDays').textContent = userData.streak || 0;

    // Total check-ins
    document.getElementById('totalCheckins').textContent = userData.moods.length;

    // Dominant mood
    const dominantMood = getDominantMood();
    document.getElementById('dominantMood').textContent = dominantMood.text;

    // Last check-in
    const lastCheckin = userData.lastCheckin ? formatDate(userData.lastCheckin) : 'Never';
    document.getElementById('lastCheckin').textContent = lastCheckin;
}

// Get dominant mood
function getDominantMood() {
    if (userData.moods.length === 0) {
        return { mood: 'none', text: '-', emoji: '' };
    }

    const moodCounts = {};
    userData.moods.forEach(entry => {
        moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });

    let maxCount = 0;
    let dominantMood = 'none';
    
    for (const [mood, count] of Object.entries(moodCounts)) {
        if (count > maxCount) {
            maxCount = count;
            dominantMood = mood;
        }
    }

    const MOOD_EMOJI = {
        happy: '😊',
        stressed: '😰',
        anxious: '😟',
        sad: '😢',
        tired: '😴'
    };

    return {
        mood: dominantMood,
        text: `${MOOD_EMOJI[dominantMood] || ''} ${dominantMood.charAt(0).toUpperCase() + dominantMood.slice(1)}`,
        emoji: MOOD_EMOJI[dominantMood] || ''
    };
}

// Create charts
function createCharts() {
    if (userData.moods.length === 0) {
        showNoDataMessage();
        return;
    }

    createMoodTrendChart();
    createMoodDistributionChart();
}

// Show no data message
function showNoDataMessage() {
    const chartContainers = document.querySelectorAll('.chart-container');
    chartContainers.forEach(container => {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--text-secondary);">
                <i class="fas fa-chart-line" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                <p>No mood data yet. Start tracking your moods in the chat!</p>
            </div>
        `;
    });
}

// Create mood trend chart
function createMoodTrendChart() {
    const ctx = document.getElementById('moodTrendChart');
    if (!ctx) return;

    // Get last 7 days of data
    const last7Days = getLast7DaysData();

    // Destroy existing chart
    if (moodTrendChart) {
        moodTrendChart.destroy();
    }

    moodTrendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: last7Days.labels,
            datasets: [{
                label: 'Mood Score',
                data: last7Days.scores,
                borderColor: '#B8A4E8',
                backgroundColor: 'rgba(184, 164, 232, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: '#B8A4E8',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(74, 74, 74, 0.9)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            const moodNames = ['Very Negative', 'Negative', 'Neutral', 'Positive', 'Very Positive'];
                            return `Mood: ${moodNames[context.parsed.y - 1] || 'Unknown'}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 1,
                    max: 5,
                    ticks: {
                        stepSize: 1,
                        callback: function(value) {
                            const labels = ['😢', '😟', '😐', '😊', '😄'];
                            return labels[value - 1] || '';
                        },
                        font: {
                            size: 16
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// Get last 7 days data
function getLast7DaysData() {
    const today = new Date();
    const last7Days = [];
    const labels = [];
    const scores = [];

    // Generate last 7 days
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);
        
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        labels.push(dayName);

        // Find moods for this day
        const dayMoods = userData.moods.filter(entry => {
            const entryDate = new Date(entry.timestamp);
            entryDate.setHours(0, 0, 0, 0);
            return entryDate.getTime() === date.getTime();
        });

        if (dayMoods.length > 0) {
            // Calculate average mood score for the day
            const avgScore = dayMoods.reduce((sum, entry) => sum + getMoodScore(entry.mood), 0) / dayMoods.length;
            scores.push(avgScore);
        } else {
            scores.push(null); // No data for this day
        }
    }

    return { labels, scores };
}

// Get mood score (1-5)
function getMoodScore(mood) {
    const scores = {
        sad: 1,
        anxious: 2,
        tired: 2,
        stressed: 3,
        happy: 5
    };
    return scores[mood] || 3;
}

// Create mood distribution chart
function createMoodDistributionChart() {
    const ctx = document.getElementById('moodDistributionChart');
    if (!ctx) return;

    // Count mood occurrences
    const moodCounts = {
        happy: 0,
        stressed: 0,
        anxious: 0,
        sad: 0,
        tired: 0
    };

    userData.moods.forEach(entry => {
        if (moodCounts.hasOwnProperty(entry.mood)) {
            moodCounts[entry.mood]++;
        }
    });

    // Destroy existing chart
    if (moodDistributionChart) {
        moodDistributionChart.destroy();
    }

    moodDistributionChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['😊 Happy', '😰 Stressed', '😟 Anxious', '😢 Sad', '😴 Tired'],
            datasets: [{
                data: [
                    moodCounts.happy,
                    moodCounts.stressed,
                    moodCounts.anxious,
                    moodCounts.sad,
                    moodCounts.tired
                ],
                backgroundColor: [
                    '#43E97B',
                    '#FFB84D',
                    '#FF6B6B',
                    '#7CB9E8',
                    '#B8A4E8'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 13,
                            family: 'Poppins'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(74, 74, 74, 0.9)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Create mood calendar
function createMoodCalendar() {
    const calendarContainer = document.getElementById('moodCalendar');
    if (!calendarContainer) return;

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // Get first day of month and number of days
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const numDays = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    let calendarHTML = '';

    // Add day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        calendarHTML += `<div style="text-align: center; font-weight: 600; padding: 0.5rem; color: var(--text-secondary);">${day}</div>`;
    });

    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarHTML += '<div></div>';
    }

    // Add days of month
    for (let day = 1; day <= numDays; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const dateStr = date.toISOString().split('T')[0];

        // Find mood for this day
        const dayMoods = userData.moods.filter(entry => {
            return entry.timestamp.split('T')[0] === dateStr;
        });

        let moodEmoji = '';
        let hasMood = false;
        
        if (dayMoods.length > 0) {
            hasMood = true;
            const lastMood = dayMoods[dayMoods.length - 1];
            const moodEmojis = {
                happy: '😊',
                stressed: '😰',
                anxious: '😟',
                sad: '😢',
                tired: '😴'
            };
            moodEmoji = moodEmojis[lastMood.mood] || '';
        }

        const isToday = day === today.getDate() && currentMonth === today.getMonth();
        const todayStyle = isToday ? 'border-color: var(--primary); font-weight: 700;' : '';

        calendarHTML += `
            <div class="calendar-day ${hasMood ? 'has-mood' : ''}" style="${todayStyle}">
                <div class="day-number">${day}</div>
                <div class="day-mood">${moodEmoji}</div>
            </div>
        `;
    }

    calendarContainer.innerHTML = calendarHTML;
}

// Generate insights
function generateInsights() {
    const insightsContainer = document.getElementById('insightsGrid');
    if (!insightsContainer) return;

    if (userData.moods.length < 3) {
        insightsContainer.innerHTML = `
            <div class="insight-card">
                <i class="fas fa-info-circle"></i>
                <p>Keep logging your moods to see personalized insights! Track at least 3 moods to get started.</p>
            </div>
        `;
        return;
    }

    const insights = [];

    // Streak insight
    if (userData.streak >= 7) {
        insights.push({
            icon: 'fa-fire',
            text: `Amazing! You've maintained a ${userData.streak}-day check-in streak! Consistency is key to understanding your patterns. Keep it up! 🔥`,
            color: '#FFB84D'
        });
    } else if (userData.streak >= 3) {
        insights.push({
            icon: 'fa-star',
            text: `Great job on your ${userData.streak}-day streak! Try to reach 7 days for deeper insights into your mood patterns. ⭐`,
            color: '#43E97B'
        });
    }

    // Mood pattern insights
    const recentMoods = userData.moods.slice(-7);
    const negativeMoodCount = recentMoods.filter(m => ['sad', 'anxious', 'stressed'].includes(m.mood)).length;
    const positiveMoodCount = recentMoods.filter(m => m.mood === 'happy').length;

    if (negativeMoodCount >= 5) {
        insights.push({
            icon: 'fa-heart',
            text: 'I\'ve noticed you\'ve been experiencing some difficult emotions lately. Remember, it\'s okay to reach out for support. Consider talking to a counselor or trusted adult. 💙',
            color: '#FF6B6B'
        });
    } else if (positiveMoodCount >= 5) {
        insights.push({
            icon: 'fa-smile',
            text: 'You\'ve been feeling happy most of the week! That\'s wonderful! Keep doing what makes you feel good and maintain those positive habits. 😊',
            color: '#43E97B'
        });
    }

    // Time-based insights
    const morningMoods = userData.moods.filter(m => {
        const hour = new Date(m.timestamp).getHours();
        return hour >= 6 && hour < 12;
    });

    if (morningMoods.length >= 5) {
        insights.push({
            icon: 'fa-sun',
            text: 'You tend to check in during mornings. Morning mood tracking is great for starting your day with self-awareness! ☀️',
            color: '#FFB84D'
        });
    }

    // Recommendations
    const dominantMood = getDominantMood();
    if (dominantMood.mood === 'stressed' || dominantMood.mood === 'anxious') {
        insights.push({
            icon: 'fa-spa',
            text: 'Your most common mood has been stress/anxiety. Try incorporating daily breathing exercises, short walks, or journaling into your routine. 🧘‍♀️',
            color: '#B8A4E8'
        });
    }

    if (insights.length === 0) {
        insights.push({
            icon: 'fa-lightbulb',
            text: 'Keep tracking your moods consistently to unlock personalized insights about your emotional patterns and well-being! 💡',
            color: '#7CB9E8'
        });
    }

    // Display insights
    insightsContainer.innerHTML = insights.map(insight => `
        <div class="insight-card">
            <i class="fas ${insight.icon}" style="color: ${insight.color};"></i>
            <p>${insight.text}</p>
        </div>
    `).join('');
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
