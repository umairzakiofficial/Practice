// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Skill bars animation
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                bar.classList.add('animate');
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillsSection = document.getElementById('skills');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
});

// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
let mobileMenuOpen = false;

menuBtn.addEventListener('click', () => {
    mobileMenuOpen = !mobileMenuOpen;
    const navLinks = document.querySelector('nav .hidden.md\\:flex');

    if (mobileMenuOpen) {
        navLinks.classList.remove('hidden');
        navLinks.classList.add('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'glass', 'p-6', 'space-y-4');
    } else {
        navLinks.classList.add('hidden');
        navLinks.classList.remove('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'glass', 'p-6', 'space-y-4');
    }
});

// Typing effect for subtitle
const subtitle = document.querySelector('#home p:nth-of-type(1)');
const text = 'Frontend Developer';
let index = 0;
const typingSpeed = 100;

function type() {
    if (index < text.length) {
        subtitle.innerHTML = text.substring(0, index + 1) + '<span class="cursor"></span>';
        index++;
        setTimeout(type, typingSpeed);
    }
}

setTimeout(() => {
    subtitle.innerHTML = '<span class="cursor"></span>';
    type();
}, 1000);