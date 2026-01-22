// Configuration
const UNLOCK_DATE = new Date('January 23, 2026 00:00:00').getTime();

// DOM Elements
const countdownOverlay = document.getElementById('countdownOverlay');
const mainContent = document.getElementById('mainContent');
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const unlockMessage = document.getElementById('unlockMessage');
const unlockButton = document.getElementById('unlockButton');
const currentTimeElement = document.getElementById('currentTime');
const distanceElement = document.getElementById('distance');
const todayDateElement = document.getElementById('todayDate');
const messageCards = document.querySelectorAll('.message-card');

// Initialize the website
function initWebsite() {
    updateCountdown();
    updateCurrentTime();
    
    // Set up intervals
    setInterval(updateCountdown, 1000);
    setInterval(updateCurrentTime, 1000);
    
    // Set up event listeners
    unlockButton.addEventListener('click', unlockWebsite);
    
    // Set up message card click handlers
    messageCards.forEach(card => {
        card.addEventListener('click', function() {
            const messageId = this.getAttribute('data-message');
            toggleMessage(messageId);
        });
    });
    
    // Developer bypass (remove in production)
    setupDeveloperBypass();
}

// Update the countdown timer
function updateCountdown() {
    const now = new Date().getTime();
    const timeLeft = UNLOCK_DATE - now;

    // If the unlock time has arrived
    if (timeLeft <= 0) {
        daysElement.textContent = '00';
        hoursElement.textContent = '00';
        minutesElement.textContent = '00';
        secondsElement.textContent = '00';
        
        unlockMessage.classList.add('show');
        unlockButton.classList.add('show');
        return;
    }

    // Calculate days, hours, minutes, seconds
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    // Update display
    daysElement.textContent = days.toString().padStart(2, '0');
    hoursElement.textContent = hours.toString().padStart(2, '0');
    minutesElement.textContent = minutes.toString().padStart(2, '0');
    secondsElement.textContent = seconds.toString().padStart(2, '0');
}

// Update current time display
function updateCurrentTime() {
    const now = new Date();
    currentTimeElement.textContent = now.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// Unlock the website
function unlockWebsite() {
    const now = new Date().getTime();
    
    // Double-check the time (in case someone manipulates client-side)
    if (now >= UNLOCK_DATE) {
        // Add unlocking animation
        countdownOverlay.style.opacity = '0';
        countdownOverlay.style.transition = 'opacity 1s ease';
        
        setTimeout(() => {
            countdownOverlay.style.display = 'none';
            mainContent.classList.remove('hidden');
            
            // Start website functions
            updateWebsiteContent();
            showCelebration();
        }, 1000);
    } else {
        alert("Not quite time yet! Please wait until midnight on January 23, 2026.");
    }
}

// Update website content after unlock
function updateWebsiteContent() {
    updateDistance();
    updateDate();
}

// Toggle secret messages
function toggleMessage(id) {
    const msg = document.getElementById(`msg${id}`);
    if (msg.style.display === "block") {
        msg.style.display = "none";
    } else {
        // Close any other open messages
        document.querySelectorAll('.secret-message').forEach(m => {
            m.style.display = "none";
        });
        msg.style.display = "block";
    }
}


// Update today's date
function updateDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    todayDateElement.textContent = now.toLocaleDateString('en-US', options);
}

// Celebration effect when unlocked
function showCelebration() {
    const header = document.querySelector('.header h1');
    header.innerHTML = header.innerHTML.replace('❤️', '❤️🎉🎊');
    
    // Add some celebratory text
    const celebrationMsg = document.createElement('div');
    celebrationMsg.innerHTML = '<p style="color:#ffde59; font-size:1.5rem; margin-top:20px; animation: heartbeat 1s infinite;"><i class="fas fa-star"></i> Happy 5th Anniversary! <i class="fas fa-star"></i></p>';
    document.querySelector('.header').appendChild(celebrationMsg);
    
    // Add confetti effect
    createConfetti();
}

// Simple confetti effect
function createConfetti() {
    const colors = ['#ff7ee6', '#6ee7ff', '#ffde59', '#ff4757'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.opacity = '0.8';
        confetti.style.zIndex = '9999';
        document.body.appendChild(confetti);
        
        // Animate confetti
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
            { transform: `translateY(${window.innerHeight + 20}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
        });
        
        // Remove confetti after animation
        animation.onfinish = () => confetti.remove();
    }
}

// Developer bypass for testing (remove in final version)
function setupDeveloperBypass() {
    // Keyboard shortcut: Ctrl+Shift+U
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key === 'U') {
            if (confirm("Developer: Bypass countdown and unlock website?")) {
                unlockWebsite();
            }
        }
    });
    
    // Also allow direct function call from console
    window.unlockWebsite = unlockWebsite;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initWebsite);

// For testing: you can also call updateCountdown() from console to see changes
window.updateCountdown = updateCountdown;