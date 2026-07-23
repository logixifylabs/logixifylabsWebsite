/* ===================== PRELOADER ===================== */
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        document.body.style.overflow = '';
        AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 80 });
    }, 2500);
});

/* ===================== NAVBAR SCROLL ===================== */
const navbar = document.querySelector('.navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
});

/* ===================== HAMBURGER ===================== */
const hamburger = document.querySelector('.hamburger');
const mobileDrawer = document.querySelector('.mobile-drawer');
const mobileOverlay = document.querySelector('.mobile-overlay');

function toggleMenu() {
    hamburger.classList.toggle('active');
    mobileDrawer.classList.toggle('open');
    mobileOverlay.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active'));
    document.body.style.overflow = hamburger.classList.contains('active') ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleMenu);
mobileOverlay.addEventListener('click', toggleMenu);

document.querySelectorAll('.mobile-drawer a').forEach(link => {
    link.addEventListener('click', () => {
        if (mobileDrawer.classList.contains('open')) toggleMenu();
    });
});

/* ===================== CUSTOM CURSOR ===================== */
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (window.innerWidth > 1024) {
    document.addEventListener('mousemove', (e) => {
        cursorDot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
        cursorRing.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });

    document.querySelectorAll('a, button, .service-card, .portfolio-card, .blog-card, .pricing-card, .why-card, .about-stat-card')
        .forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
        });
}

/* ===================== PARTICLES ===================== */
(function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];
    const count = 80;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(108, 99, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < count; i++) particles.push(new Particle());

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(108, 99, 255, ${0.08 * (1 - dist / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawLines();
        requestAnimationFrame(animate);
    }
    animate();
})();

/* ===================== STAT COUNTER ===================== */
document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.getAttribute('data-count')) || 0;
    const isPercent = el.textContent.includes('%');
    let current = 0;
    const increment = Math.ceil(target / 40);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const interval = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(interval);
                    }
                    el.textContent = current + (isPercent ? '%' : '+');
                }, 30);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.3 });
    observer.observe(el);
});

/* ===================== TYPED CURSOR ===================== */
const cursorElement = document.querySelector('.typed-cursor');
if (cursorElement) {
    const texts = ['Web Apps', 'Mobile Apps', 'AI Solutions', 'SaaS Platforms', 'Cloud Systems', 'E-commerce Solutions', 'Custom Software', 'Enterprise Systems'];
    let idx = 0,
        charIdx = 0,
        isDeleting = false;
    let currentText = '';

    function typeEffect() {
        const fullText = texts[idx];
        if (!isDeleting) {
            currentText = fullText.substring(0, charIdx + 1);
            charIdx++;
            if (charIdx === fullText.length) {
                isDeleting = true;
                setTimeout(typeEffect, 2500);
                return;
            }
        } else {
            currentText = fullText.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                isDeleting = false;
                idx = (idx + 1) % texts.length;
                setTimeout(typeEffect, 500);
                return;
            }
        }
        cursorElement.textContent = currentText + '|';
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
    setTimeout(typeEffect, 1000);
}

/* ===================== SWIPER ===================== */
new Swiper('.testimonials-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 4000, disableOnInteraction: true },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});

/* ===================== SERVICES TOGGLE ===================== */
const servicesToggleBtn = document.querySelector('.services-toggle-btn');
const servicesGrid = document.getElementById('services-grid');

if (servicesToggleBtn && servicesGrid) {
    const serviceCards = Array.from(servicesGrid.querySelectorAll('.service-card'));
    const hiddenCards = serviceCards.slice(3);

    hiddenCards.forEach(card => card.classList.add('is-hidden'));

    servicesToggleBtn.addEventListener('click', () => {
        const isExpanded = servicesToggleBtn.classList.toggle('is-active');
        hiddenCards.forEach(card => card.classList.toggle('is-hidden'));
        servicesToggleBtn.setAttribute('aria-expanded', String(isExpanded));
        const toggleText = servicesToggleBtn.querySelector('.services-toggle-text');
        if (toggleText) {
            toggleText.textContent = isExpanded ? 'See Less Services' : 'See More Services';
        }
    });
}

/* ===================== PORTFOLIO FILTERS ===================== */
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        portfolioCards.forEach(card => {
            const categories = card.dataset.category.split(' ');
            if (filter === 'all' || categories.includes(filter)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.4s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

/* ===================== FAQ ===================== */

    document.querySelectorAll('.faq-question').forEach(question => {
      question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        // Close all others
        document.querySelectorAll('.faq-item').forEach(i => {
          i.classList.remove('active');
          i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        // Toggle current
        if (!isActive) {
          item.classList.add('active');
          question.setAttribute('aria-expanded', 'true');
        } else {
          question.setAttribute('aria-expanded', 'false');
        }
      });
    });


/* ===================== CONTACT FORM ===================== */
const submitBtn = document.getElementById('submitBtn');
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

// EmailJS Configuration
const EMAILJS_PUBLIC_KEY = 'fKL47T45RMx_WXvav';
const EMAILJS_SERVICE_ID = 'service_nbf2v35';
const EMAILJS_TEMPLATE_ID = 'template_4n3wn87';

// Initialize EmailJS
(function() {
    emailjs.init(EMAILJS_PUBLIC_KEY);
})();

function validateField(input) {
    const group = input.closest('.form-group');
    if (input.hasAttribute('required') && !input.value.trim()) {
        group.classList.add('error');
        return false;
    }
    if (input.type === 'email' && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
            group.classList.add('error');
            return false;
        }
    }
    group.classList.remove('error');
    return true;
}

submitBtn.addEventListener('click', function() {
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;
    inputs.forEach(input => {
        if (!validateField(input)) isValid = false;
    });

    if (!isValid) {
        inputs.forEach(input => {
            input.addEventListener('input', () => validateField(input));
            input.addEventListener('change', () => validateField(input));
        });
        return;
    }

    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

    // Prepare template parameters
    const templateParams = {
        fullName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim() || 'Not provided',
        company: document.getElementById('company').value.trim() || 'Not provided',
        service: document.getElementById('service').value,
        budget: document.getElementById('budget').value || 'Not specified',
        message: document.getElementById('message').value.trim()
    };

    // Send email via EmailJS
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(function(response) {
            console.log('Email sent successfully!', response.status, response.text);
            form.style.display = 'none';
            success.classList.add('show');
        })
        .catch(function(error) {
            console.error('Email sending failed:', error);
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
            alert('Failed to send message. Please try again or email us directly at hello@logixifylab.com');
        });
});

/* ===================== SCROLL TO TOP ===================== */
const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
        scrollBtn.classList.add('visible');
    } else {
        scrollBtn.classList.remove('visible');
    }
});
scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===================== CERTIFIED BADGE ===================== */
const badge = document.getElementById('certifiedBadge');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 800) {
        badge.classList.add('visible');
    } else {
        badge.classList.remove('visible');
    }
});

/* ===================== NEWSLETTER ===================== */
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input.value.trim()) {
        alert('Thank you for subscribing! 🎉');
        input.value = '';
    }
});

/* ===================== SMOOTH SCROLL ===================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ===================== RIPPLE EFFECT ===================== */
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

console.log('🚀 Logixify Lab — Premium Software Development Agency');
console.log('💡 Built with ❤️ by Logixify Lab Team');