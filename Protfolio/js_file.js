// Loading Animation
window.addEventListener('load', function() {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
    }
});

// Portfolio item click effect
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', function() {
        // Add a subtle pulse effect when clicked
        this.style.transform = 'translateY(-10px) scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Form submission handling
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form elements
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.textContent = 'Sending...';
    submitBtn.style.background = 'var(--accent-secondary)';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = '#4ecdc4';
        
        // Reset form
        this.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 3000);
    }, 2000);
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - scrolled / window.innerHeight;
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.portfolio-item, .service-card, .about-content, .about-image');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});

// Mobile menu toggle (basic functionality)
document.querySelector('.mobile-menu').addEventListener('click', function() {
    const spans = this.querySelectorAll('span');
    spans.forEach((span, index) => {
        span.style.transform = span.style.transform ? '' : `rotate(${index === 1 ? 45 : -45}deg)`;
    });
});

// Add floating animation to portfolio items on hover
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'float 6s ease-in-out infinite';
        }, 10);
    });

    item.addEventListener('mouseleave', function() {
        this.style.animation = 'none';
    });
});

// Add typing effect to hero title (optional enhancement)
function typeWriter() {
    const heroTitle = document.querySelector('.hero-title');
    const text = 'VISUAL\nSTORYTELLER';
    heroTitle.innerHTML = '';
    
    let i = 0;
    function type() {
        if (i < text.length) {
            if (text.charAt(i) === '\n') {
                heroTitle.innerHTML += '<br>';
            } else {
                heroTitle.innerHTML += text.charAt(i);
            }
            i++;
            setTimeout(type, 100);
        }
    }
    
    // Start typing effect after page load
    setTimeout(type, 2000);
}

// Precise custom cursor effect
document.addEventListener('DOMContentLoaded', function() {
    // Create main cursor (precise center point)
    const cursor = document.createElement('div');
    cursor.style.position = 'fixed';
    cursor.style.width = '4px';
    cursor.style.height = '4px';
    cursor.style.background = 'var(--accent-color)';
    cursor.style.borderRadius = '50%';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    cursor.style.transform = 'translate(-50%, -50%)';
    cursor.style.transition = 'none';
    cursor.style.boxShadow = '0 0 10px rgba(255, 107, 107, 0.5)';
    document.body.appendChild(cursor);

    // Create cursor ring (visual indicator)
    const cursorRing = document.createElement('div');
    cursorRing.style.position = 'fixed';
    cursorRing.style.width = '24px';
    cursorRing.style.height = '24px';
    cursorRing.style.border = '2px solid rgba(255, 107, 107, 0.3)';
    cursorRing.style.borderRadius = '50%';
    cursorRing.style.pointerEvents = 'none';
    cursorRing.style.zIndex = '9998';
    cursorRing.style.transform = 'translate(-50%, -50%)';
    cursorRing.style.transition = 'all 0.1s ease-out';
    document.body.appendChild(cursorRing);

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    // Update cursor position with maximum precision
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Instant cursor movement for precision
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // Smooth ring animation
    function animateRing() {
        const speed = 0.15;
        ringX += (mouseX - ringX) * speed;
        ringY += (mouseY - ringY) * speed;
        
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
        
        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .portfolio-item, .service-card, .skill-tag');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            cursor.style.background = 'var(--accent-secondary)';
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.boxShadow = '0 0 15px rgba(78, 205, 196, 0.8)';
            cursorRing.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorRing.style.borderColor = 'rgba(78, 205, 196, 0.6)';
        });

        el.addEventListener('mouseleave', function() {
            cursor.style.background = 'var(--accent-color)';
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.boxShadow = '0 0 10px rgba(255, 107, 107, 0.5)';
            cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorRing.style.borderColor = 'rgba(255, 107, 107, 0.3)';
        });
    });

    // Hide default cursor
    document.body.style.cursor = 'none';
    
    // Show default cursor and hide custom on form inputs for better UX
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('mouseenter', function() {
            document.body.style.cursor = 'text';
            cursor.style.opacity = '0';
            cursorRing.style.opacity = '0';
        });

        input.addEventListener('mouseleave', function() {
            document.body.style.cursor = 'none';
            cursor.style.opacity = '1';
            cursorRing.style.opacity = '1';
        });
    });

    // Handle window focus/blur to show/hide custom cursor
    window.addEventListener('blur', function() {
        cursor.style.opacity = '0';
        cursorRing.style.opacity = '0';
    });

    window.addEventListener('focus', function() {
        cursor.style.opacity = '1';
        cursorRing.style.opacity = '1';
    });
});

// Enhanced service card hover effects
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.service-icon');
        icon.style.transform = 'scale(1.2) rotate(5deg)';
        icon.style.transition = 'transform 0.3s ease';
    });

    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.service-icon');
        icon.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Add skill tag interaction
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('click', function() {
        // Add a ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(255, 255, 255, 0.3)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.marginLeft = '-10px';
        ripple.style.marginTop = '-10px';

        this.style.position = 'relative';
        this.appendChild(ripple);

        setTimeout(() => {
            this.removeChild(ripple);
        }, 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);