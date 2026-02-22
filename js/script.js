document.addEventListener('DOMContentLoaded', () => {
    const typedTextElement = document.getElementById('typed-text');
    const cursorElement = document.getElementById('cursor');
    const text = "Welcome to RetroTerminal OS v1.0\nInitializing systems...\nLoading modules... [OK]\nEstablishing connection... [OK]\nAccess granted. Type 'help' for commands or 'start' to begin.";
    const typingSpeed = 50; // Milliseconds per character

    let charIndex = 0;

    function typeWriter() {
        if (charIndex < text.length) {
            typedTextElement.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, typingSpeed);
        } else {
            cursorElement.style.display = 'inline'; // Ensure cursor is visible after typing
        }
    }

    // Start the typing animation
    typeWriter();

    // Optional: Make cursor blink continuously even if typing is not active
    setInterval(() => {
        cursorElement.style.visibility = (cursorElement.style.visibility === 'hidden' ? 'visible' : 'hidden');
    }, 500); // Blinks every 500ms
});