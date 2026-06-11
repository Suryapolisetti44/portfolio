/* ==================== MENU SHOW Y HIDDEN ==================== */
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close');

/* Validate if constant exists */
if(navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

/* Validate if constant exists */
if(navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/* ==================== REMOVE MENU MOBILE ==================== */
const navLink = document.querySelectorAll('.nav__link');

function linkAction() {
    const navMenu = document.getElementById('nav-menu');
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction));

/* ==================== STICKY HEADER ==================== */
function scrollHeader() {
    const header = document.getElementById('header');
    // When the scroll is greater than 50 viewport height, add the scroll-header class to the header tag
    if(this.scrollY >= 50) header.classList.add('scroll-header'); else header.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);

/* ==================== SHOW SCROLL UP ==================== */
function scrollUp() {
    const scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if(this.scrollY >= 350) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll');
}
window.addEventListener('scroll', scrollUp);

/* ==================== SCROLL SECTIONS ACTIVE LINK ==================== */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 150; // Offset for navbar
        const sectionId = current.getAttribute('id');
        const activeLink = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if(activeLink) {
            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                activeLink.classList.add('active-link');
            } else {
                activeLink.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

/* ==================== PURE JS TYPING EFFECT ==================== */
const typingText = document.getElementById('typing-text');
const words = ["Software Developer", "ServiceNow Developer", "AI/ML Graduate", "Data Analyst"];
let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typeDelay = 100;

function typeEffect() {
    const currentWord = words[wordIdx];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIdx - 1);
        charIdx--;
        typeDelay = 50; // Deleting is faster
    } else {
        typingText.textContent = currentWord.substring(0, charIdx + 1);
        charIdx++;
        typeDelay = 120; // Normal typing speed
    }

    // Word complete, pause and start deleting
    if (!isDeleting && charIdx === currentWord.length) {
        typeDelay = 1500; // Pause at full word
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        typeDelay = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typeDelay);
}

// Start typing effect on DOM load
document.addEventListener('DOMContentLoaded', () => {
    if (typingText) setTimeout(typeEffect, 1000);
});

/* ==================== INTERSECTION OBSERVER FOR ANIMATIONS ==================== */
// Scroll Reveal animation setup
const revealElements = document.querySelectorAll('.strength-card, .skills__content, .project__card, .cert__card, .timeline__item, .edu__item, .contact__card, .contact__form-container');

// Set '.reveal' helper class to all animatable items
revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Trigger animation once
        }
    });
}, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));


/* ==================== DYNAMIC THEME (DARK / LIGHT) ==================== */
const themeButton = document.getElementById('theme-button');
const darkThemeClass = 'light-theme'; // CSS class to swap variables
const iconThemeClass = 'fa-sun'; // font-awesome icon to swap
const iconThemeDarkClass = 'fa-moon';

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

// Obtain current theme status
const getCurrentTheme = () => document.body.classList.contains(darkThemeClass) ? 'light' : 'dark';
const getCurrentIcon = () => themeButton.querySelector('i').classList.contains(iconThemeClass) ? 'sun' : 'moon';

// If previous choice exists, apply
if (selectedTheme) {
    document.body.classList[selectedTheme === 'light' ? 'add' : 'remove'](darkThemeClass);
    const themeIcon = themeButton.querySelector('i');
    if (selectedIcon === 'sun') {
        themeIcon.classList.remove(iconThemeDarkClass);
        themeIcon.classList.add(iconThemeClass);
    } else {
        themeIcon.classList.remove(iconThemeClass);
        themeIcon.classList.add(iconThemeDarkClass);
    }
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the light theme class
    document.body.classList.toggle(darkThemeClass);
    const themeIcon = themeButton.querySelector('i');
    
    // Toggle icon classes
    if (themeIcon.classList.contains(iconThemeDarkClass)) {
        themeIcon.classList.remove(iconThemeDarkClass);
        themeIcon.classList.add(iconThemeClass);
    } else {
        themeIcon.classList.remove(iconThemeClass);
        themeIcon.classList.add(iconThemeDarkClass);
    }
    
    // Save selection to localStorage
    localStorage.setItem('selected-theme', getCurrentTheme());
    localStorage.setItem('selected-icon', getCurrentIcon());
});

/* ==================== CONTACT FORM HANDLER ==================== */
const contactForm = document.getElementById('contact-form');
const contactResponse = document.getElementById('contact-response');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show status
        contactResponse.textContent = "Sending message...";
        contactResponse.className = "contact__message";
        
        // Simulate sending feedback (Dynamic Ready for API hook)
        setTimeout(() => {
            contactResponse.textContent = "Thank you! Your message has been sent successfully. Mahesh will contact you shortly.";
            contactResponse.className = "contact__message contact__message--success";
            
            // Clear input fields
            contactForm.reset();
            
            // Clear message after 5 seconds
            setTimeout(() => {
                contactResponse.textContent = "";
            }, 6000);
        }, 1500);
    });
}
