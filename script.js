// DOM Elements
const aboutModal = document.getElementById('aboutModal');
const contactModal = document.getElementById('contactModal');
const scrollDown = document.getElementById('scrollDown');
const scrollTop = document.getElementById('scrollTop');
const viewCase1 = document.getElementById('viewCase1');
const viewCase2 = document.getElementById('viewCase2');
const backBtn1 = document.getElementById('backBtn1');
const backBtn2 = document.getElementById('backBtn2');
const case1Detail = document.getElementById('case1Detail');
const case2Detail = document.getElementById('case2Detail');

// Modal Functions
function openModal(modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// About/Contact buttons click handlers (Event Delegation)
document.addEventListener('click', function(e) {
    // Check if clicked element is an about button
    if (e.target.classList.contains('about-btn') || 
        (e.target.closest('.about-btn') && e.target.closest('.about-btn').classList.contains('about-btn'))) {
        openModal(aboutModal);
    }
    
    // Check if clicked element is a contact button
    if (e.target.classList.contains('contact-btn') || 
        (e.target.closest('.contact-btn') && e.target.closest('.contact-btn').classList.contains('contact-btn'))) {
        openModal(contactModal);
    }
    
    // Close modals when clicking close button
    if (e.target.classList.contains('close') || e.target.classList.contains('close-info')) {
        const modal = e.target.closest('.modal') || e.target.closest('.info-box');
        if (modal) {
            if (modal.classList.contains('modal')) {
                closeModal(modal);
            } else {
                modal.style.display = 'none';
            }
        }
    }
    
    // Close modal when clicking outside modal content
    if (e.target.classList.contains('modal')) {
        closeModal(e.target);
    }
});

// Scroll Down
scrollDown.addEventListener('click', () => {
    document.getElementById('work').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
});

// Scroll to Top
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTop.style.display = 'block';
    } else {
        scrollTop.style.display = 'none';
    }
});

scrollTop.addEventListener('click', () => {
    window.scrollTo({ 
        top: 0, 
        behavior: 'smooth' 
    });
});

// Case Study Navigation
viewCase1.addEventListener('click', () => {
    case1Detail.style.display = 'block';
    document.body.style.overflow = 'hidden';
    initializeSlideshow();
});

viewCase2.addEventListener('click', () => {
    case2Detail.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

backBtn1.addEventListener('click', () => {
    case1Detail.style.display = 'none';
    document.body.style.overflow = 'auto';
});

backBtn2.addEventListener('click', () => {
    case2Detail.style.display = 'none';
    document.body.style.overflow = 'auto';
    closeAllInfoBoxes();
});

// Slideshow Functionality
function initializeSlideshow() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slide-dots .dot');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    
    let currentSlide = 0;
    
    // Show slide function
    function showSlide(n) {
        // Hide all slides
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Ensure index is within bounds
        currentSlide = (n + slides.length) % slides.length;
        
        // Show current slide
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    // Next slide function
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    // Previous slide function
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // Initialize first slide
    showSlide(0);
    
    // Event listeners for navigation
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
    }
    
    // Event listeners for dots
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            showSlide(slideIndex);
        });
    });
}

// Map Icon Interactions
function closeAllInfoBoxes() {
    document.querySelectorAll('.info-box').forEach(box => {
        box.style.display = 'none';
    });
}

// Map icon click handlers
document.querySelectorAll('.map-icon').forEach(icon => {
    icon.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const infoBox = document.getElementById(targetId);
        
        closeAllInfoBoxes();
        infoBox.style.display = 'block';
    });
});

// Close info box when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('info-box')) {
        e.target.style.display = 'none';
    }
});

// Close info box with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeAllInfoBoxes();
        if (aboutModal.style.display === 'flex') closeModal(aboutModal);
        if (contactModal.style.display === 'flex') closeModal(contactModal);
    }
});

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effect to map icons
    document.querySelectorAll('.map-icon').forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translate(-50%, -50%) scale(1.2)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
});