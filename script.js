function closeBanner() {
    const banner = document.getElementById('topBanner');
    banner.classList.add('hidden');
}
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    const navButtons = document.querySelector('.nav-buttons');
    navMenu.classList.toggle('active');
    if (navButtons) {
        navButtons.classList.toggle('active');
    }
}
document.addEventListener('click', function(event) {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.querySelector('.hamburger');
    const navButtons = document.querySelector('.nav-buttons');
    
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(event.target) && 
        !hamburger.contains(event.target)) {
        navMenu.classList.remove('active');
        if (navButtons) {
            navButtons.classList.remove('active');
        }
    }
});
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
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
    } else {
        header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const revealElements = document.querySelectorAll('.reveal');
    const counters = document.querySelectorAll('.count-up');
    const bankCards = document.querySelectorAll('.bank-logo-item');
    const resourceCards = document.querySelectorAll('.resource-card');
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    const addVisibleClass = element => element.classList.add('visible');

    if (prefersReducedMotion.matches) {
        revealElements.forEach(addVisibleClass);
    } else if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    addVisibleClass(entry.target);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        revealElements.forEach(addVisibleClass);
    }

    const setCounterToTarget = counter => {
        const target = Number(counter.dataset.target || counter.textContent || 0);
        counter.textContent = target.toLocaleString();
    };

    const animateCounter = counter => {
        const targetValue = Number(counter.dataset.target || 0);
        if (!targetValue || prefersReducedMotion.matches) {
            setCounterToTarget(counter);
            return;
        }
        const duration = 1200;
        let start = null;
        function step(timestamp) {
            if (!start) {
                start = timestamp;
            }
            const progress = Math.min((timestamp - start) / duration, 1);
            const currentValue = Math.floor(progress * targetValue);
            counter.textContent = currentValue.toLocaleString();
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                counter.textContent = targetValue.toLocaleString();
            }
        }
        requestAnimationFrame(step);
    };

    if (counters.length) {
        if (prefersReducedMotion.matches) {
            counters.forEach(setCounterToTarget);
        } else if ('IntersectionObserver' in window) {
            const counterObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.6 });
            counters.forEach(counter => counterObserver.observe(counter));
        } else {
            counters.forEach(animateCounter);
        }
    }

    if (!prefersReducedMotion.matches && hasFinePointer && bankCards.length) {
        bankCards.forEach(card => {
            card.addEventListener('mousemove', event => {
                const bounds = card.getBoundingClientRect();
                const relativeX = (event.clientX - bounds.left) / bounds.width;
                const relativeY = (event.clientY - bounds.top) / bounds.height;
                const tiltX = (relativeY - 0.5) * 12;
                const tiltY = (relativeX - 0.5) * -12;
                card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(0)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    if (resourceCards.length) {
        resourceCards.forEach(card => {
            card.addEventListener('click', () => {
                const isActive = card.classList.contains('active');
                resourceCards.forEach(other => {
                    if (other !== card) {
                        other.classList.remove('active');
                    }
                });
                card.classList.toggle('active', !isActive);
            });
            card.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    card.click();
                }
            });
        });
    }
});
