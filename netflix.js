// Netflix Clone - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initEmailForm();
    initCarousel();
    initFAQ();
    initSignIn();
    
    // Add smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
});

// Email Form Handler
function initEmailForm() {
    const emailInput = document.getElementById('email-input');
    const emailForm = document.querySelector('.email-form');
    const errorMessage = document.getElementById('error-message');
    const getStartedBtn = document.querySelector('.get-started-btn');
    
    if (!emailInput || !emailForm || !getStartedBtn) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateEmail(email) {
        return emailRegex.test(email);
    }

    function showError(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'block';
        }
    }

    function hideError() {
        if (errorMessage) {
            errorMessage.textContent = '';
            errorMessage.style.display = 'none';
        }
    }

    // Real-time validation
    emailInput.addEventListener('input', function() {
        const email = this.value.trim();
        
        if (email === '') {
            hideError();
            return;
        }

        if (!validateEmail(email)) {
            showError('Please enter a valid email address.');
        } else {
            hideError();
        }
    });

    // Form submission
    emailForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();

        if (email === '') {
            showError('Email is required.');
            emailInput.focus();
            return;
        }

        if (!validateEmail(email)) {
            showError('Please enter a valid email address.');
            emailInput.focus();
            return;
        }

        hideError();
        
        // Loading state
        const originalContent = getStartedBtn.innerHTML;
        getStartedBtn.textContent = 'Getting Started...';
        getStartedBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            alert(`Welcome! We'll send updates to ${email}`);
            emailInput.value = '';
            getStartedBtn.innerHTML = originalContent;
            getStartedBtn.disabled = false;
        }, 1500);
    });
}

// Carousel Handler
function initCarousel() {
    const carousel = document.getElementById('carousel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (!carousel || !prevBtn || !nextBtn) return;
    
    let currentIndex = 0;
    const cardWidth = 148;
    const cardsToShow = window.innerWidth <= 768 ? 2 : window.innerWidth <= 1024 ? 3 : 5;
    const totalCards = carousel.children.length;
    const maxIndex = Math.max(0, totalCards - cardsToShow);

    function updateCarousel() {
        const translateX = -currentIndex * cardWidth;
        carousel.style.transform = `translateX(${translateX}px)`;
        
        prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
        
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= maxIndex;
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    });

    updateCarousel();

    window.addEventListener('resize', updateCarousel);
}
// FAQ Handler
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Close all other FAQ items
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== this) {
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    const otherAnswer = otherQuestion.parentElement.querySelector('.faq-answer');
                    if (otherAnswer) otherAnswer.classList.remove('active');
                }
            });

            // Toggle current FAQ item
            if (isExpanded) {
                this.setAttribute('aria-expanded', 'false');
                faqAnswer.classList.remove('active');
            } else {
                this.setAttribute('aria-expanded', 'true');
                faqAnswer.classList.add('active');
            }
        });
    });
}

// Sign In Handler
function initSignIn() {
    const signInBtns = document.querySelectorAll('.sign-in-btn, .hero-sign-in-btn');
    
    signInBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Replace with actual sign in logic
            alert('Redirecting to sign in page...');
        });
    });
}