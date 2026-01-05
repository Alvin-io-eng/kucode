let currentSlide = 0;
let isTransitioning = false;
let slidesPerView = 1;

function updateSlidesPerView() {
    const wrapper = document.querySelector('.testimonial-carousel-wrapper');
    const width = window.innerWidth;
    
    if (width >= 1024) {
        slidesPerView = 3;
    } else if (width >= 768) {
        slidesPerView = 2;
    } else {
        slidesPerView = 1;
    }
    
    // Update the data attribute for CSS if needed
    wrapper.setAttribute('data-slides-per-view', slidesPerView);
}

function moveCarousel(direction) {
    if (isTransitioning) return;
    
    const carousel = document.querySelector('.testimonial-carousel');
    const slides = document.querySelectorAll('.testimonial');
    const totalSlides = slides.length;
    
    isTransitioning = true;
    
    // Calculate new slide index
    let newSlide = currentSlide + direction;
    
    // Handle boundaries - stop at edges instead of looping
    if (newSlide < 0) {
        newSlide = 0;
    } else if (newSlide > totalSlides - slidesPerView) {
        newSlide = totalSlides - slidesPerView;
    }
    
    currentSlide = newSlide;
    
    // Calculate translation
    const slideWidthPercentage = 100 / slidesPerView;
    const gapPercentage = (24 / carousel.parentElement.offsetWidth) * 100;
    const totalSlideWidth = slideWidthPercentage + (gapPercentage / slidesPerView);
    const translateValue = currentSlide * totalSlideWidth;
    
    carousel.style.transform = `translateX(-${translateValue}%)`;
    
    // Re-enable interaction after transition
    setTimeout(() => {
        isTransitioning = false;
    }, 600);
}

// Initialize
updateSlidesPerView();

// Update on resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        updateSlidesPerView();
        // Reset to first slide on resize for better UX
        currentSlide = 0;
        document.querySelector('.testimonial-carousel').style.transform = 'translateX(0)';
    }, 250);
});

// Auto-rotate
let autoRotate = setInterval(() => {
    const slides = document.querySelectorAll('.testimonial');
    const totalSlides = slides.length;
    
    if (currentSlide < totalSlides - slidesPerView) {
        moveCarousel(1);
    } else {
        // Go back to start
        currentSlide = -1; // Will become 0 after moveCarousel(1)
        moveCarousel(1);
    }
}, 6000);

// Pause auto-rotate on hover
const carouselWrapper = document.querySelector('.testimonial-carousel-wrapper');
carouselWrapper.addEventListener('mouseenter', () => {
    clearInterval(autoRotate);
});
carouselWrapper.addEventListener('mouseleave', () => {
    autoRotate = setInterval(() => {
        const slides = document.querySelectorAll('.testimonial');
        const totalSlides = slides.length;
        
        if (currentSlide < totalSlides - slidesPerView) {
            moveCarousel(1);
        } else {
            currentSlide = -1;
            moveCarousel(1);
        }
    }, 6000);
});

// Tab functionality
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Show corresponding content
            const tabId = button.getAttribute('data-tab');
            const tabContent = document.getElementById(tabId);
            tabContent.classList.add('active');
        });
    });
    
    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
});
// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = question.nextElementSibling;
            const toggle = question.querySelector('.faq-toggle');
            
            // Close other open items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.querySelector('.faq-question').classList.remove('active');
                    item.querySelector('.faq-answer').classList.remove('active');
                    item.querySelector('.faq-toggle').textContent = '+';
                }
            });
            
            // Toggle current item
            question.classList.toggle('active');
            answer.classList.toggle('active');
            
            // Change toggle symbol
            if (question.classList.contains('active')) {
                toggle.textContent = '−';
            } else {
                toggle.textContent = '+';
            }
        });
    });
    
    // Open first FAQ by default
    if (faqQuestions.length > 0) {
        faqQuestions[0].click();
    }
});