// JavaScript for animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('#chat-with-us');

    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            if (isElementInViewport(bar)) {
                const width = bar.style.width;
                bar.style.width = '100';
                setTimeout(() => {
                    bar.style.width = width;
                }, 200);
            }
        });
    };

    // Check if element is in viewport
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom >= 0
        );
    }

    // Initial check
    animateSkillBars();

    // Check on scroll
    window.addEventListener('scroll', animateSkillBars);

    // Smooth scrolling for links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form submission
    const form = document.querySelector('#contact-form-input');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message. I will get back to you soon!');
        form.reset();
    });
});