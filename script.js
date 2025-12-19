// Create confetti with more variety
function createConfetti() {
    const confettiContainer = document.getElementById('confetti-container');
    const confettiColors = ['#FFD1DC', '#FFE4B5', '#FFFACD', '#E0F6FF', '#FFB6C1', '#FFC0CB', '#FFD4A3'];
    const confettiShapes = ['rect', 'circle', 'triangle'];
    
    // Create more confetti for a livelier effect
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        const shape = confettiShapes[Math.floor(Math.random() * confettiShapes.length)];
        confetti.className = `confetti ${shape}`;
        confetti.style.left = Math.random() * 100 + '%';
        const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        
        if (shape === 'triangle') {
            confetti.style.borderBottomColor = color;
        } else {
            confetti.style.background = color;
        }
        
        // Vary sizes
        const size = Math.random() * 6 + 6;
        if (shape !== 'triangle') {
            confetti.style.width = size + 'px';
            confetti.style.height = size + 'px';
        } else {
            confetti.style.borderLeftWidth = size / 2 + 'px';
            confetti.style.borderRightWidth = size / 2 + 'px';
            confetti.style.borderBottomWidth = size + 'px';
        }
        
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        
        confettiContainer.appendChild(confetti);
    }
}

// Navbar scroll effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Smooth scroll
function initSmoothScroll() {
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
}

// Enhanced scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add stagger effect for cards
                if (entry.target.classList.contains('expertise-card') || 
                    entry.target.classList.contains('why-item') ||
                    entry.target.classList.contains('recommendation-item')) {
                    const cards = entry.target.parentElement.children;
                    Array.from(cards).forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('visible');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in').forEach(el => {
        observer.observe(el);
    });

    // Observe cards separately for stagger effect
    document.querySelectorAll('.expertise-card, .why-item, .recommendation-item').forEach(el => {
        observer.observe(el);
    });
}

// Parallax effect for hero section
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// Custom cursor effect
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });

    // Add active state on hover
    const interactiveElements = document.querySelectorAll('a, button, .expertise-card, .why-item, .recommendation-item, .dancer');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
    });
}

// Typing effect for hero title
function initTypingEffect() {
    const title = document.querySelector('.hero h1');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        title.style.opacity = '1';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
            }
        }, 100);
    }
}

// Add click ripple effect
function initRippleEffect() {
    const interactiveElements = document.querySelectorAll('.cta-button, .expertise-card, .why-item, .recommendation-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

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

// Add floating particles
function initFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = ['#FFD1DC', '#FFE4B5', '#E0F6FF', '#FFFACD'][Math.floor(Math.random() * 4)];
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = Math.random() * 0.5 + 0.3;
        particle.style.animation = `float-particle ${Math.random() * 10 + 10}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.pointerEvents = 'none';
        hero.appendChild(particle);
    }
    
    // Add animation keyframes
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes float-particle {
            0%, 100% {
                transform: translate(0, 0);
            }
            25% {
                transform: translate(20px, -20px);
            }
            50% {
                transform: translate(-20px, -40px);
            }
            75% {
                transform: translate(-20px, 20px);
            }
        }
    `;
    document.head.appendChild(floatStyle);
}

// Add music note animation on scroll
function initMusicNotes() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    createMusicNote(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(section);
    });
}

function createMusicNote(section) {
    const note = document.createElement('div');
    note.textContent = '♪';
    note.style.position = 'absolute';
    note.style.fontSize = '2rem';
    note.style.color = 'rgba(255, 182, 193, 0.5)';
    note.style.left = Math.random() * 100 + '%';
    note.style.top = '20%';
    note.style.animation = 'music-note-float 3s ease-out forwards';
    note.style.pointerEvents = 'none';
    note.style.zIndex = '1';
    
    section.style.position = 'relative';
    section.appendChild(note);
    
    setTimeout(() => {
        note.remove();
    }, 3000);
}

// Add music note animation
const musicNoteStyle = document.createElement('style');
musicNoteStyle.textContent = `
    @keyframes music-note-float {
        0% {
            opacity: 0;
            transform: translateY(0) rotate(0deg);
        }
        50% {
            opacity: 1;
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) rotate(360deg);
        }
    }
`;
document.head.appendChild(musicNoteStyle);

// Add bounce effect to cards on hover
function initCardBounce() {
    const cards = document.querySelectorAll('.expertise-card, .why-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.animation = 'card-bounce 0.5s ease';
        });
        
        card.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
}

// Add card bounce animation
const cardBounceStyle = document.createElement('style');
cardBounceStyle.textContent = `
    @keyframes card-bounce {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(cardBounceStyle);

// Add text highlight effect
function initTextHighlight() {
    const highlights = document.querySelectorAll('.highlight');
    
    highlights.forEach(highlight => {
        highlight.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(120deg, rgba(255, 182, 193, 0.3) 0%, rgba(255, 182, 193, 0.3) 100%)';
            this.style.backgroundRepeat = 'no-repeat';
            this.style.backgroundSize = '100% 0.2em';
            this.style.backgroundPosition = '0 88%';
            this.style.transition = 'all 0.3s ease';
        });
    });
}

// Add counter animation for numbers (if any)
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Add shake effect on logo click
function initLogoShake() {
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function() {
            this.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    }
}

// Add shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// Add confetti burst on button click
function initConfettiBurst() {
    const buttons = document.querySelectorAll('.cta-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createConfettiBurst(e.clientX, e.clientY);
        });
    });
}

function createConfettiBurst(x, y) {
    const colors = ['#FFD1DC', '#FFE4B5', '#FFFACD', '#E0F6FF', '#FFB6C1'];
    
    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '10000';
        
        const angle = (Math.PI * 2 * i) / 15;
        const velocity = 100 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        document.body.appendChild(confetti);
        
        let posX = x;
        let posY = y;
        let opacity = 1;
        
        const animate = () => {
            posX += vx * 0.1;
            posY += vy * 0.1 + 2;
            opacity -= 0.02;
            
            confetti.style.left = posX + 'px';
            confetti.style.top = posY + 'px';
            confetti.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        };
        
        animate();
    }
}

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createConfetti();
    initNavbar();
    initSmoothScroll();
    initScrollAnimations();
    initParallax();
    initCustomCursor();
    initTypingEffect();
    initRippleEffect();
    initFloatingParticles();
    initMusicNotes();
    initCardBounce();
    initTextHighlight();
    initCounterAnimation();
    initLogoShake();
    initConfettiBurst();
    
    console.log('🎉 HANA DANCE STUDIO 페이지가 활기차게 로드되었습니다!');
});

// Add page visibility API for pause/resume animations
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});

