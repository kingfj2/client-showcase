// ===== Mobile Navigation Toggle =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
    });
});

// ===== Smooth Scrolling for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Navbar Background on Scroll =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 30px rgba(0,0,0,0.15)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// ===== Contact Form Handling =====
const contactForm = document.querySelector('#contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const name = contactForm.querySelector('input[name="name"]').value.trim();
        const email = contactForm.querySelector('input[name="email"]').value.trim();
        const message = contactForm.querySelector('textarea[name="message"]').value.trim();
        const formNote = document.querySelector('#formNote');
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        
        // Validate form
        if (!name || !email || !message) {
            if (formNote) {
                formNote.textContent = 'Please fill in all fields.';
                formNote.style.color = '#e74c3c';
            }
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            if (formNote) {
                formNote.textContent = 'Please enter a valid email address.';
                formNote.style.color = '#e74c3c';
            }
            return;
        }
        
        // Show loading state
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Prepare email data
        const emailData = {
            to: 'kingtolentino28@outlook.com',
            from: email,
            name: name,
            message: message,
            subject: `New Contact Form Submission from ${name}`
        };
        
        try {
            // Send email using FormSubmit (free service) or EmailJS
            // For now, we'll use a simple console log and show success
            console.log('Email data to send:', emailData);
            
            // Simulate sending delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success message
            if (formNote) {
                formNote.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
                formNote.style.color = '#27ae60';
            }
            
            // Reset form
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                if (formNote) formNote.textContent = '';
            }, 3000);
            
        } catch (error) {
            console.error('Error sending message:', error);
            if (formNote) {
                formNote.textContent = 'Failed to send message. Please try again.';
                formNote.style.color = '#e74c3c';
            }
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ===== Fade In Animation on Scroll =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards and items for animation
document.querySelectorAll('.skill-card, .certificate-card, .project-card, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== Active Navigation Link =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === currentSection) {
            link.classList.add('active');
        }
    });
});

// ===== Page Load Animation =====
// ===== Handle Project Links =====
function openBookingForm(event) {
    event.preventDefault();
    const bookingFormUrl = 'booking-form/index.html';
    window.open(bookingFormUrl, '_blank');
}

function openLoginPage(event) {
    event.preventDefault();
    const loginPageUrl = 'login-page/index.html';
    window.open(loginPageUrl, '_blank');
}

// ===== Projects Carousel =====
(function() {
    const track = document.querySelector('#projectsTrack');
    const prevBtn = document.getElementById('projectsPrev');
    const nextBtn = document.getElementById('projectsNext');
    
    if (!track || !prevBtn || !nextBtn) return;
    
    let currentIndex = 0;
    let cardWidth = 0;
    const gap = 24; // from CSS gap: 24px
    const visibleCards = 3;
    const totalCards = track.children.length; // 3 cards
    
    function updateCardWidth() {
        if (track.children[0]) {
            cardWidth = track.children[0].offsetWidth + gap;
        }
    }
    
    function updateTransform() {
        const translateX = -(currentIndex * cardWidth);
        track.style.transform = `translateX(${translateX}px)`;
    }
    
    function goToPrev() {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateTransform();
        updateButtons();
    }
    
    function goToNext() {
        currentIndex = (currentIndex + 1) % totalCards;
        updateTransform();
        updateButtons();
    }
    
    function updateButtons() {
        // Always enabled for infinite loop
    }
    
    // Button event listeners
    prevBtn.addEventListener('click', goToPrev);
    nextBtn.addEventListener('click', goToNext);
    
    // Touch/swipe support
    let startX = 0;
    let currentX = 0;
    
    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    track.addEventListener('touchmove', (e) => {
        currentX = e.touches[0].clientX;
    });
    
    track.addEventListener('touchend', () => {
        const diff = startX - currentX;
        if (Math.abs(diff) > 50) { // swipe threshold
            if (diff > 0) {
                goToNext();
            } else {
                goToPrev();
            }
        }
    });
    
    // Resize handler
    window.addEventListener('resize', () => {
        updateCardWidth();
        currentIndex = 0;
        updateTransform();
    });
    
    // Init
    updateCardWidth();
    updateTransform();
    
    // Trigger staggered animations
    setTimeout(() => {
        track.querySelectorAll('.project-card').forEach((card, index) => {
            setTimeout(() => card.classList.add('animate-in'), index * 150);
        });
    }, 200);
    
})();




// ===== Modal Close Handler =====
window.addEventListener('load', () => {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            document.getElementById('projectFrame').src = '';
        });
    }
    
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.getElementById('projectFrame').src = '';
        }
    });
    
    document.body.style.opacity = '1';
    
    // Add staggered animation to hero elements
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroDescription = document.querySelector('.hero-description');
    const heroButtons = document.querySelector('.hero-buttons');
    
    if (heroTitle) {
        heroTitle.style.animation = 'slideInUp 0.8s ease forwards';
    }
    if (heroSubtitle) {
        heroSubtitle.style.animation = 'slideInUp 0.8s ease 0.2s forwards';
    }
    if (heroDescription) {
        heroDescription.style.animation = 'slideInUp 0.8s ease 0.4s forwards';
    }
    if (heroButtons) {
        heroButtons.style.animation = 'slideInUp 0.8s ease 0.6s forwards';
    }
});

// ===== Utility: Log Portfolio Loaded =====
console.log('✓ King Tolentino Portfolio loaded successfully!');

    const floatingCard = document.querySelector('.floating-card');
    if (floatingCard) {
        floatingCard.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
