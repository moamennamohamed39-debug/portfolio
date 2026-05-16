// ============================================
// TYPING ANIMATION
// ============================================

const typingTexts = [
    "Building scalable data pipelines",
    "Designing intelligent analytics systems",
    "Automating ETL workflows",
    "Transforming raw data into insights",
];

let currentTextIndex = 0;
let displayText = "";
let isDeleting = false;

function typeWriter() {
    const typingElement = document.getElementById("typingText");
    const currentFullText = typingTexts[currentTextIndex];

    if (!isDeleting) {
        if (displayText.length < currentFullText.length) {
            displayText = currentFullText.slice(0, displayText.length + 1);
            typingElement.textContent = displayText;
            setTimeout(typeWriter, 50);
        } else {
            setTimeout(() => {
                isDeleting = true;
                typeWriter();
            }, 2000);
        }
    } else {
        if (displayText.length > 0) {
            displayText = displayText.slice(0, -1);
            typingElement.textContent = displayText;
            setTimeout(typeWriter, 30);
        } else {
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
            setTimeout(typeWriter, 500);
        }
    }
}

// ============================================
// PARTICLE ANIMATION CANVAS
// ============================================

class Particle {
    constructor(x, y, canvas) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.5 + 0.2;
        this.color = ["#38bdf8", "#a78bfa", "#4ade80", "#818cf8"][Math.floor(Math.random() * 4)];
        this.pulse = Math.random() * Math.PI * 2;
        this.canvas = canvas;
    }

    update(mouseX, mouseY) {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.pulse += 0.05;

        // Wrap around
        if (this.x < 0) this.x = this.canvas.width;
        if (this.x > this.canvas.width) this.x = 0;
        if (this.y < 0) this.y = this.canvas.height;
        if (this.y > this.canvas.height) this.y = 0;

        // Mouse interaction
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
            this.x -= dx * 0.01;
            this.y -= dy * 0.01;
        }
    }

    draw(ctx) {
        const pulseScale = 1 + Math.sin(this.pulse) * 0.3;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = 0.6 + Math.sin(this.pulse) * 0.4;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * pulseScale, 0, Math.PI * 2);
        ctx.fill();

        // Glow
        ctx.fillStyle = this.color;
        ctx.globalAlpha = 0.2;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 3 * pulseScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext("2d");
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.animationId = null;

        this.resize();
        window.addEventListener("resize", () => this.resize());
        window.addEventListener("mousemove", (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.initParticles();
    }

    initParticles() {
        this.particles = [];
        for (let i = 0; i < 80; i++) {
            this.particles.push(
                new Particle(
                    Math.random() * this.canvas.width,
                    Math.random() * this.canvas.height,
                    this.canvas
                )
            );
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw connections
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
                
                if (dist < 100) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 100) * 0.3})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }

        // Update and draw particles
        this.particles.forEach((particle) => {
            particle.update(this.mouseX, this.mouseY);
            particle.draw(this.ctx);
        });

        this.animationId = requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// NAVIGATION & SCROLL EFFECTS
// ============================================

function setupNavigation() {
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    // Navbar scroll effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Mobile menu toggle
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Close menu when link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.animation = "slideUp 0.8s ease-out forwards";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll(".about-card, .skill-card, .project-card, .contact-item").forEach((el) => {
        observer.observe(el);
    });
}

// ============================================
// FORM HANDLING
// ============================================

function setupFormHandling() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const button = form.querySelector("button");
        const originalText = button.textContent;

        // Simulate sending
        button.textContent = "Sending...";
        button.disabled = true;

        setTimeout(() => {
            button.textContent = "Message Sent!";
            button.style.background = "linear-gradient(135deg, #4ade80 0%, #22c55e 100%)";

            // Reset after 3 seconds
            setTimeout(() => {
                form.reset();
                button.textContent = originalText;
                button.disabled = false;
                button.style.background = "";
            }, 3000);
        }, 2000);
    });
}

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href === "#") return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        });
    });
}

// ============================================
// COUNTER ANIMATION
// ============================================

function animateCounters() {
    const kpiItems = document.querySelectorAll(".kpi-value");

    const observerOptions = {
        threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const text = element.textContent;
                
                // Extract number and suffix
                const match = text.match(/(\d+)(.*)/);
                if (match) {
                    const number = parseInt(match[1]);
                    const suffix = match[2];
                    let current = 0;

                    const increment = Math.ceil(number / 30);
                    const interval = setInterval(() => {
                        current += increment;
                        if (current >= number) {
                            element.textContent = number + suffix;
                            clearInterval(interval);
                        } else {
                            element.textContent = current + suffix;
                        }
                    }, 30);
                }

                observer.unobserve(element);
            }
        });
    }, observerOptions);

    kpiItems.forEach((item) => observer.observe(item));
}

// ============================================
// INITIALIZE ALL
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    // Initialize particle system
    new ParticleSystem("particleCanvas");

    // Setup typing animation
    typeWriter();

    // Setup navigation
    setupNavigation();

    // Setup intersection observer for animations
    setupIntersectionObserver();

    // Setup form handling
    setupFormHandling();

    // Setup smooth scroll
    setupSmoothScroll();

    // Animate counters
    animateCounters();

    // Add animation class to elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll(".about-card, .skill-card, .project-card");
        elements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.75) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    };

    window.addEventListener("scroll", animateOnScroll);
    animateOnScroll();
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add scroll spy for active nav link
function setupScrollSpy() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", debounce(() => {
        let current = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").slice(1) === current) {
                link.classList.add("active");
            }
        });
    }, 100));
}

// Initialize scroll spy when DOM is ready
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupScrollSpy);
} else {
    setupScrollSpy();
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener("keydown", (e) => {
    // Ctrl/Cmd + K to focus search (or contact)
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        const contactForm = document.getElementById("contactForm");
        if (contactForm) {
            contactForm.scrollIntoView({ behavior: "smooth" });
            contactForm.querySelector("input").focus();
        }
    }

    // Escape to close mobile menu
    if (e.key === "Escape") {
        const navLinks = document.getElementById("navLinks");
        navLinks.classList.remove("active");
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Lazy load images if needed
if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add("loaded");
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll("img[data-src]").forEach((img) => imageObserver.observe(img));
}

// Reduce motion for users who prefer it
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (prefersReducedMotion.matches) {
    document.documentElement.style.scrollBehavior = "auto";
}
