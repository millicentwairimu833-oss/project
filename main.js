// Main file
// Threat Alerts Data
const threatAlerts = [
    {
        title: "⚠️ Fake M-Pesa Messages",
        description: "Scammers sending fake M-Pesa confirmation SMS. Don't reply or call unknown numbers from these messages.",
        date: "Today",
        urgency: "high"
    },
    {
        title: "🎣 Phishing Emails Targeting Students",
        description: "Fake scholarship and internship emails asking for personal information. Verify before clicking links.",
        date: "2 days ago",
        urgency: "medium"
    },
    {
        title: "📱 Social Media Impersonation",
        description: "Fake profiles pretending to be university staff. Never share passwords or send money via social media.",
        date: "1 week ago",
        urgency: "high"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadThreatAlerts();
    setupMobileMenu();
    setupQuiz();
});

// Load and display threat alerts
function loadThreatAlerts() {
    const alertsContainer = document.getElementById('threatAlerts');
    
    if (!alertsContainer) return;
    
    alertsContainer.innerHTML = threatAlerts.map(alert => `
        <div class="alert-card" data-urgency="${alert.urgency}">
            <h3>${alert.title}</h3>
            <p>${alert.description}</p>
            <span class="alert-date">Posted: ${alert.date}</span>
        </div>
    `).join('');
}

// Mobile menu functionality
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            hamburger.classList.toggle('active');
        });
    }
}

// Quiz functionality
function setupQuiz() {
    const quizQuestions = [
        {
            question: "You receive an SMS from 'M-Pesa' saying you've won 50,000 KSH. What should you do?",
            options: [
                "Reply immediately to claim your prize",
                "Call the number provided to verify",
                "Ignore it and don't respond",
                "Forward it to friends"
            ],
            correct: 2
        },
        {
            question: "What makes a strong password?",
            options: [
                "Your name and birth year",
                "Simple words like 'password123'",
                "A mix of letters, numbers, and symbols",
                "Same password for all accounts"
            ],
            correct: 2
        }
    ];
    
    window.quizQuestions = quizQuestions;
}

function startQuiz() {
    // Simple alert for MVP - expand later
    alert(`Cybersecurity Quiz Starting!\n\nQuestion 1: ${window.quizQuestions[0].question}\n\nA) ${window.quizQuestions[0].options[0]}\nB) ${window.quizQuestions[0].options[1]}\nC) ${window.quizQuestions[0].options[2]}\nD) ${window.quizQuestions[0].options[3]}\n\nCorrect answer: C) ${window.quizQuestions[0].options[2]}`);
    
    // In future versions, implement full quiz modal
    console.log('Quiz started - implement modal in next version');
}

// Form submission handler for incident reports
function submitIncidentReport(formData) {
    // For MVP, just log to console and show success message
    console.log('Incident Report Submitted:', formData);
    
    // Show success message
    alert('Thank you for reporting! Your information has been submitted anonymously. We will review this threat.');
    
    // In production, this would send data to your backend
    return true;
}

// Utility function for form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { submitIncidentReport, validateEmail };
}