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

// Add active state to navigation links
const sections = document.querySelectorAll('.content-section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Animate sections on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply initial styles and observe sections
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Add particle effect on header
function createParticle() {
    const header = document.querySelector('.main-header');
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '5px';
    particle.style.height = '5px';
    particle.style.background = 'rgba(255, 215, 0, 0.6)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = '100%';
    particle.style.pointerEvents = 'none';
    particle.style.animation = 'float 3s ease-in forwards';
    
    header.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 3000);
}

// Add CSS animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        to {
            transform: translateY(-150px);
            opacity: 0;
        }
    }
    
    .nav-link.active {
        background: linear-gradient(135deg, #8b0000 0%, #c41e3a 100%);
        box-shadow: 0 4px 15px rgba(196, 30, 58, 0.4);
    }
`;
document.head.appendChild(style);

// Create particles periodically
setInterval(createParticle, 500);

// Add hover effect to info cards
const infoCards = document.querySelectorAll('.info-card');
infoCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 6px 20px rgba(196, 30, 58, 0.2)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
});

// Add click effect to founder cards
const founderCards = document.querySelectorAll('.founder-card');
founderCards.forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'scale(1.1)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add stars to background
function createStar() {
    const star = document.createElement('div');
    star.textContent = '★';
    star.style.position = 'fixed';
    star.style.fontSize = Math.random() * 20 + 10 + 'px';
    star.style.color = 'rgba(255, 215, 0, 0.15)';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.pointerEvents = 'none';
    star.style.zIndex = '-1';
    star.style.animation = 'twinkle 3s ease-in-out infinite';
    
    document.body.appendChild(star);
}

// Add twinkle animation
const twinkleStyle = document.createElement('style');
twinkleStyle.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.15; }
        50% { opacity: 0.3; }
    }
`;
document.head.appendChild(twinkleStyle);

// Create some stars
for (let i = 0; i < 15; i++) {
    createStar();
}

console.log('🚩 Giai cấp công nhân các nước đoàn kết lại! ⚒');

