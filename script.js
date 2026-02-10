document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll Animations (Fade Up)
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible to avoid re-triggering
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => scrollObserver.observe(el));

    // 2. Skill Bar Animation
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
                skillObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    const skillBars = document.querySelectorAll('.bar');
    skillBars.forEach(bar => skillObserver.observe(bar));

    // 3. 3D Tilt Effect for Cards
    const cards = document.querySelectorAll('.card, .card-wide, .course-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate center relative to the card
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate rotation (limit max rotation to +/- 8deg)
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8; // Positive X means rotateY positive

            // Apply transform
            // We use standard transform for best performance
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

            // Optional: Dynamic Glare Effect
            // Can be added if we had a glare element, but let's keep it clean for now
        });

        card.addEventListener('mouseleave', () => {
            // Reset state
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
});
