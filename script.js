document.addEventListener('DOMContentLoaded', function() {
    // Typing Animation
    const options = {
        strings: [
            "Full-Stack Developer",
            "Tech Enthusiast",
            "Problem Solver"
        ],
        typeSpeed: 50,
        backSpeed: 30,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    };
    const typed = new Typed('#typed-text', options);

    // Fade-in Animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    const elementsToAnimate = document.querySelectorAll('[data-aos]');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });

    // Navbar background change on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = '#1c1f23';
        } else {
            navbar.style.backgroundColor = 'var(--bg-dark)';
        }
    });
});
