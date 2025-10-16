// Interactive Elements and Animations

// Light Diya Function
function lightDiya(diya) {
    const flame = diya.querySelector('.diya-flame');
    const base = diya.querySelector('.diya-base');
    
    if (flame.classList.contains('hidden')) {
        flame.classList.remove('hidden');
        flame.classList.add('lit');
        base.style.boxShadow = '0 0 25px rgba(255, 215, 0, 0.8)';
        
        // Add sparkle effect
        createSparkles(diya);
        
        // Play lighting sound (if audio is available)
        playLightSound();
        
        // Show wish message
        showWishMessage();
    }
}

// Create Sparkles Effect
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #ffd700;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${rect.left + rect.width/2}px;
                top: ${rect.top + rect.height/2}px;
                animation: sparkleAnimation 1s ease-out forwards;
            `;
            
            document.body.appendChild(sparkle);
            
            // Random direction for sparkle
            const angle = (i / 8) * 360;
            const distance = 50 + Math.random() * 30;
            const x = Math.cos(angle * Math.PI / 180) * distance;
            const y = Math.sin(angle * Math.PI / 180) * distance;
            
            sparkle.style.setProperty('--x', x + 'px');
            sparkle.style.setProperty('--y', y + 'px');
            
            setTimeout(() => sparkle.remove(), 1000);
        }, i * 100);
    }
}

// Add sparkle animation CSS
const sparkleCSS = `
    @keyframes sparkleAnimation {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(var(--x), var(--y)) scale(1);
            opacity: 0;
        }
    }
`;

// Add the CSS to document
const style = document.createElement('style');
style.textContent = sparkleCSS;
document.head.appendChild(style);

// Share Wishes Function
function shareWishes() {
    // Show the share modal
    const modal = document.getElementById('shareModal');
    modal.classList.remove('hidden');
}

function closeShareModal() {
    const modal = document.getElementById('shareModal');
    modal.classList.add('hidden');
}

function shareToWhatsApp() {
    const wishText = "🪔 Happy Diwali! May the festival of lights bring joy, prosperity, and happiness to your life! ✨ #Diwali2025 #FestivalOfLights\n\nCreated by: Om Kanawade\nWebsite: " + window.location.href;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(wishText)}`;
    window.open(whatsappUrl, '_blank');
    closeShareModal();
}

function shareToTelegram() {
    const wishText = "🪔 Happy Diwali! May the festival of lights bring joy, prosperity, and happiness to your life! ✨ #Diwali2025 #FestivalOfLights\n\nCreated by: Om Kanawade\nWebsite: " + window.location.href;
    const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(wishText)}`;
    window.open(telegramUrl, '_blank');
    closeShareModal();
}

function shareToFacebook() {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(facebookUrl, '_blank');
    closeShareModal();
}

function shareToTwitter() {
    const wishText = "🪔 Happy Diwali! May the festival of lights bring joy, prosperity, and happiness to your life! ✨ #Diwali2025 #FestivalOfLights Created by: Om Kanawade";
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(wishText)}&url=${encodeURIComponent(window.location.href)}`;
    window.open(twitterUrl, '_blank');
    closeShareModal();
}

function copyToClipboard() {
    const wishText = "🪔 Happy Diwali! May the festival of lights bring joy, prosperity, and happiness to your life! ✨ #Diwali2025 #FestivalOfLights\n\nCreated by: Om Kanawade\nWebsite: " + window.location.href;
    
    navigator.clipboard.writeText(wishText).then(() => {
        showNotification('Diwali wishes and website link copied to clipboard! 🪔');
        closeShareModal();
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = wishText;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Diwali wishes copied to clipboard! 🪔');
        closeShareModal();
    });
}

// Show Wish Message
function showWishMessage() {
    const messages = [
        "✨ Your wish has been sent to the universe! ✨",
        "🪔 May your dreams come true this Diwali! 🪔",
        "🎆 Prosperity and joy are on their way! 🎆",
        "💫 The lights will guide your path to happiness! 💫",
        "🌟 Your positive energy is shining bright! 🌟"
    ];
    
    const message = messages[Math.random() * messages.length | 0];
    showNotification(message);
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff6b35, #ffd700);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: bold;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.5s ease-out;
        max-width: 300px;
        text-align: center;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-in forwards';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add slide animations
const slideCSS = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

style.textContent += slideCSS;

// Play Light Sound (placeholder function)
function playLightSound() {
    // In a real implementation, you would play an actual sound file
    // For now, we'll just create a visual feedback
    document.body.style.animation = 'flash 0.3s ease-out';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 300);
}

// Add flash animation
const flashCSS = `
    @keyframes flash {
        0% { filter: brightness(1); }
        50% { filter: brightness(1.2); }
        100% { filter: brightness(1); }
    }
`;

style.textContent += flashCSS;

// Auto-create some ambient effects when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Show welcome message
    setTimeout(() => {
        showNotification('🪔 Welcome! Click on diyas to light them and make a wish! 🪔');
    }, 2000);
    
    // Close modal when clicking outside
    const modal = document.getElementById('shareModal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeShareModal();
        }
    });
});

// Easter egg - Konami code for special effect
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up, Up, Down, Down, Left, Right, Left, Right, B, A

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Special Diwali surprise!
        specialDiwaliEffect();
        konamiCode = [];
    }
});

function specialDiwaliEffect() {
    showNotification('🎉 Special Diwali Magic Activated! 🎉');
    
    // Light all diyas automatically
    const diyas = document.querySelectorAll('.virtual-diya');
    diyas.forEach((diya, index) => {
        setTimeout(() => {
            if (diya.querySelector('.diya-flame').classList.contains('hidden')) {
                lightDiya(diya);
            }
        }, index * 500);
    });
}

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Responsive adjustments
window.addEventListener('resize', function() {
    // Adjust effects for mobile
    if (window.innerWidth < 768) {
        // Reduce particle count for better performance on mobile
        const style = document.createElement('style');
        style.textContent = `
            .firework { animation-duration: 1s; }
            .sparkle { animation-duration: 0.8s; }
        `;
        document.head.appendChild(style);
    }
});