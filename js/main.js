// Init Lenis smooth scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Init GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('hero-video');

    // Ensure the video plays automatically and loops independently
    video.muted = true;
    video.loop = true;
    video.setAttribute('playsinline', ''); // Essential for iOS autoplay

    // Promise handling for autoplay policies
    const playPromise = video.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.warn("Autoplay prevented:", error);
        });
    }

    // --- SCROLL ANIMATIONS --- //

    // Trigger entrance animation for text title and blocks on load
    setTimeout(() => {
        const title = document.getElementById('hero-title');
        if (title) title.classList.add('reveal-active');

        // Active animate-on-scroll classes that are visible on load
        document.querySelectorAll('.animate-on-scroll:not(.active)').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 300);

    // Intersection Observer for other animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.querySelector('.text-reveal-wrapper')) {
                    entry.target.classList.add('reveal-active');
                }
            }
        });
    }, { threshold: 0.1 });

    // Ensure other items animate on scroll
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
});

// --- LOGIN MODAL LOGIC --- //
function toggleLoginModal() {
    const modal = document.getElementById('login-modal');
    const modalContent = document.getElementById('login-modal-content');

    // If it's currently hidden (opacity-0), we show it
    if (modal.classList.contains('opacity-0')) {
        // Remove hidden/pointer-events state
        modal.classList.remove('opacity-0', 'pointer-events-none');

        // Add active state to inner content
        setTimeout(() => {
            modalContent.classList.remove('scale-95', 'opacity-0');
            modalContent.classList.add('scale-100', 'opacity-100');
        }, 10);

        // Pause Lenis smooth scrolling when modal is open to prevent background movement
        lenis.stop();
    } else {
        // Hide inner content first for animation
        modalContent.classList.remove('scale-100', 'opacity-100');
        modalContent.classList.add('scale-95', 'opacity-0');

        // Wait for inner content to shrink/fade, then hide the whole backdrop
        setTimeout(() => {
            modal.classList.add('opacity-0', 'pointer-events-none');
            // Only resume scrolling if the register modal isn't simultaneously opening
            if (document.getElementById('register-modal').classList.contains('opacity-0')) {
                lenis.start();
            }
        }, 300);
    }
}

// --- REGISTER MODAL LOGIC --- //
function toggleRegisterModal() {
    const modal = document.getElementById('register-modal');
    const modalContent = document.getElementById('register-modal-content');

    if (modal.classList.contains('opacity-0')) {
        modal.classList.remove('opacity-0', 'pointer-events-none');
        setTimeout(() => {
            modalContent.classList.remove('scale-95', 'opacity-0');
            modalContent.classList.add('scale-100', 'opacity-100');
        }, 10);
        lenis.stop();
    } else {
        modalContent.classList.remove('scale-100', 'opacity-100');
        modalContent.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            modal.classList.add('opacity-0', 'pointer-events-none');
            // Only resume scrolling if the login modal isn't simultaneously opening
            if (document.getElementById('login-modal').classList.contains('opacity-0')) {
                lenis.start();
            }
        }, 300);
    }
}
// --- BUY CHECKOUT MODAL LOGIC (ADULT HUMOR) --- //
function toggleBuyModal() {
    const modal = document.getElementById('buy-modal');
    const modalContent = document.getElementById('buy-modal-content');

    if (modal.classList.contains('opacity-0')) {
        modal.classList.remove('opacity-0', 'pointer-events-none');
        setTimeout(() => {
            modalContent.classList.remove('scale-95', 'opacity-0');
            modalContent.classList.add('scale-100', 'opacity-100');
        }, 10);
        lenis.stop();
    } else {
        modalContent.classList.remove('scale-100', 'opacity-100');
        modalContent.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            modal.classList.add('opacity-0', 'pointer-events-none');

            // Resume scroll if other modals aren't open
            if (document.getElementById('login-modal').classList.contains('opacity-0') &&
                document.getElementById('register-modal').classList.contains('opacity-0')) {
                lenis.start();
            }
        }, 300);
    }
}
// --- SCROLL TO CTA ACTION --- //
function scrollToCTA() {
    lenis.scrollTo('#cta');
}
