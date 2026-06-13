// Wait until the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. DYNAMIC SERVICES FILTER / SEARCH ---
    const searchInput = document.querySelector('.search-box input'); // Targets your header search if you have one
    const cards = document.querySelectorAll('.card');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            cards.forEach(card => {
                const serviceName = card.querySelector('h3').textContent.toLowerCase();
                const serviceDescription = card.querySelector('p').textContent.toLowerCase();
                
                if (serviceName.includes(searchTerm) || serviceDescription.includes(searchTerm)) {
                    card.style.display = "block"; // Show match
                } else {
                    card.style.display = "none";  // Hide non-match
                }
            });
        });
    }

    // --- 2. SMOOTH SCROLLING FOR NAVIGATION LINKS ---
    const navLinks = document.querySelectorAll('.nav-links a, .cta-btn');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            // Only scroll smoothly if it's an internal ID anchor link (e.g., #services)
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // --- 3. DYNAMIC CARD HOVER GLOW EFFECT ---
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = "translateY(-5px)";
            card.style.boxShadow = "0 10px 20px rgba(179, 25, 25, 0.15)"; // Soft red glow on hover
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = "translateY(0)";
            card.style.boxShadow = "none";
        });
    });
});