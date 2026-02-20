document.addEventListener('DOMContentLoaded', () => {
    const greeting = document.getElementById('greeting');
    const button = document.getElementById('cta-button');
    const card = document.getElementById('main-card');

    const greetings = [
        "Hello World",
        "Welcome Home",
        "Glad You're Here",
        "Stay a While",
        "Look Around"
    ];

    let currentGreetingIndex = 0;

    button.addEventListener('click', () => {
        // Simple text cycle
        currentGreetingIndex = (currentGreetingIndex + 1) % greetings.length;
        
        // Add a small scale effect to the greeting
        greeting.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        greeting.style.transform = 'scale(0.8)';
        greeting.style.opacity = '0';

        setTimeout(() => {
            greeting.textContent = greetings[currentGreetingIndex];
            greeting.style.transform = 'scale(1)';
            greeting.style.opacity = '1';
        }, 300);

        // Optional: change button text after first click
        if (button.textContent === 'Click me') {
            button.textContent = 'Change Greeting';
        }
    });

    // Add a mouse move parallax effect to the card
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    // Reset transform on mouse leave
    document.addEventListener('mouseleave', () => {
        card.style.transition = 'all 0.5s ease';
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });

    // Remove transition when mouse enters (so moves are snappy)
    document.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });
});
