// ==========================================
// SMOOTH SCROLL NAVIGATION
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            updateActiveNav();
        }
    });
});

// ==========================================
// ACTIVE NAVIGATION LINK
// ==========================================
function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const scrollPosition = window.scrollY;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = getAnimationForElement(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function getAnimationForElement(element) {
    if (element.classList.contains('project-card')) {
        return 'fadeInUp 0.8s ease-out forwards';
    }
    if (element.classList.contains('timeline-item')) {
        return 'fadeInUp 0.8s ease-out forwards';
    }
    if (element.classList.contains('achievement-item')) {
        return 'fadeInUp 0.8s ease-out forwards';
    }
    if (element.classList.contains('stat')) {
        return 'scaleIn 0.8s ease-out forwards';
    }
    return 'fadeInUp 0.8s ease-out forwards';
}

// Observe elements with animation classes
document.querySelectorAll('.project-card, .timeline-item, .achievement-item, .stat, .cert-card').forEach(element => {
    observer.observe(element);
});

// ==========================================
// HAMBURGER MENU
// ==========================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.style.display = 'none';
            hamburger.classList.remove('active');
        });
    });
}

// ==========================================
// CONTACT FORM HANDLER
// ==========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelectorAll('input[type="text"]')[1]?.value || '';
        const message = this.querySelector('textarea').value;

        // Validate form
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');

        // Reset form
        this.reset();

        // In a real application, you would send this data to your backend
        console.log({
            name: name,
            email: email,
            subject: subject,
            message: message
        });
    });
}

// Notification function
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }
        .notification-success {
            background: #00b894;
            color: white;
        }
        .notification-error {
            background: #ff6b6b;
            color: white;
        }
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(notification);

    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
            document.head.removeChild(style);
        }, 300);
    }, 4000);
}

// ==========================================
// SKILL BAR ANIMATION
// ==========================================
let skillBarsAnimated = false;

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const percentage = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.transition = 'width 1.5s ease-out';
            bar.style.width = percentage;
        }, 100);
    });
}

// Trigger skill bar animation when skills section is visible
const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillBarsAnimated) {
                animateSkillBars();
                skillBarsAnimated = true;
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillsObserver.observe(skillsSection);
}

// ==========================================
// PARALLAX EFFECT
// ==========================================
window.addEventListener('scroll', () => {
    const stars = document.querySelector('.stars');
    if (stars) {
        const scrollPosition = window.scrollY;
        stars.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// ==========================================
// COUNTER ANIMATION
// ==========================================
function animateCounters() {
    const stats = document.querySelectorAll('.stat h3');
    
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50; // Animate over 50 steps
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + (isNaN(target) ? '' : '');
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current) + (isNaN(target) ? '' : '');
            }
        }, 30);
    });
}

// Trigger counter animation when about section is visible
const aboutSection = document.querySelector('.about');
let countersAnimated = false;

if (aboutSection) {
    const countersObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                animateCounters();
                countersAnimated = true;
                countersObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    countersObserver.observe(aboutSection);
}

// ==========================================
// MOUSE MOVE EFFECT
// ==========================================
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.project-card, .cert-card, .skill-category');
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Only apply effect if mouse is within reasonable distance
        if (x > -100 && x < rect.width + 100 && y > -100 && y < rect.height + 100) {
            const rotateX = (y - rect.height / 2) / 10;
            const rotateY = (x - rect.width / 2) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        } else {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        }
    });
});

// ==========================================
// LOADING ANIMATION
// ==========================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ==========================================
// PAGE LOAD ANIMATIONS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Add stagger animation to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Initialize
    updateActiveNav();
});

// ==========================================
// NAVBAR BACKGROUND ON SCROLL
// ==========================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'linear-gradient(135deg, #2563eb, #1e40af)';
        navbar.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.25)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #2563eb, #1e40af)';
        navbar.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.15)';
    }
});

// ==========================================
// TOOLTIP FUNCTIONALITY
// ==========================================
const tooltips = document.querySelectorAll('[data-tooltip]');

tooltips.forEach(element => {
    element.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = e.target.getAttribute('data-tooltip');
        tooltip.style.cssText = `
            position: absolute;
            background: rgba(108, 92, 231, 0.9);
            color: white;
            padding: 5px 10px;
            border-radius: 5px;
            font-size: 0.8rem;
            white-space: nowrap;
            z-index: 1000;
            pointer-events: none;
        `;
        
        document.body.appendChild(tooltip);
        
        const rect = e.target.getBoundingClientRect();
        tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
    });

    element.addEventListener('mouseleave', () => {
        const tooltip = document.querySelector('.tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    });
});

// ==========================================
// SMOOTH PAGE TRANSITIONS
// ==========================================
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('http')) {
        e.preventDefault();
        const url = e.target.getAttribute('href');
        
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease-out';
        
        setTimeout(() => {
            window.location.href = url;
        }, 300);
    }
});

// ==========================================
// PRINT STYLES
// ==========================================
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('section').forEach(section => {
        section.style.pageBreakInside = 'avoid';
    });
});

console.log('Portfolio loaded successfully!');
