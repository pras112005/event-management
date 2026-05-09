/* 
    EventX Pro - Interactive Logic
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Typing Effect for Hero ---
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const textArray = ["Luxury Weddings", "Corporate Excellence", "Epic Concerts", "Global Conferences"];
        let textIndex = 0;
        let charIndex = 0;
        
        function type() {
            if (charIndex < textArray[textIndex].length) {
                typingElement.textContent += textArray[textIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, 100);
            } else {
                setTimeout(erase, 2000);
            }
        }
        
        function erase() {
            if (charIndex > 0) {
                typingElement.textContent = textArray[textIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, 50);
            } else {
                textIndex = (textIndex + 1) % textArray.length;
                setTimeout(type, 500);
            }
        }
        type();
    }

    // --- 2. Event Countdown Timer ---
    const countdown = () => {
        const countDate = new Date("Dec 31, 2026 00:00:00").getTime();
        const now = new Date().getTime();
        const gap = countDate - now;

        const second = 1000;
        const minute = second * 60;
        const hour = minute * 60;
        const day = hour * 24;

        const d = Math.floor(gap / day);
        const h = Math.floor((gap % day) / hour);
        const m = Math.floor((gap % hour) / minute);
        const s = Math.floor((gap % minute) / second);

        if(document.getElementById('days')) {
            document.getElementById('days').innerText = d;
            document.getElementById('hours').innerText = h;
            document.getElementById('minutes').innerText = m;
            document.getElementById('seconds').innerText = s;
        }
    };
    if(document.getElementById('days')) setInterval(countdown, 1000);

    // --- 3. Interactive Image Swap ---
    window.swapImage = (element, newSrc) => {
        element.dataset.oldSrc = element.src;
        element.src = newSrc;
    };
    window.restoreImage = (element) => {
        element.src = element.dataset.oldSrc;
    };

    // --- 4. Booking Alert ---
    window.bookNow = (eventName) => {
        alert(`Thank you for choosing EventX Pro! Your inquiry for "${eventName}" has been received.`);
    };

    // --- 5. Form Validation ---
    window.validateInput = (input) => {
        if (input.value.trim() === "") {
            input.style.borderColor = "var(--event-red)";
        } else {
            input.style.borderColor = "var(--electric-blue)";
        }
    };

    // --- 6. Input Glow ---
    window.focusGlow = (input) => {
        input.style.boxShadow = "var(--neon-shadow)";
    };

    // --- 7. Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
