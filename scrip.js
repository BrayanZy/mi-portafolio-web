'use strict';

/**
 * =================================
 * 🚀 GENERAL UTILITIES
 * =================================
 */

// Universal class toggle utility
const elementToggleFunc = (elem) => elem.classList.toggle("active");

/**
 * =================================
 * 🧭 SIDEBAR AND PAGE NAVIGATION
 * =================================
 */

const sidebar = document.querySelector("[data-sidebar]");
// ✅ CORRECCIÓN CLAVE: Selecciona el botón de contacto por su ID
const sidebarBtn = document.getElementById("contact-toggle"); 
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// Sidebar toggle for mobile
// Este bloque ahora SÓLO se activa con el botón "Show Contacts ☎️"
if (sidebarBtn && sidebar) {
    sidebarBtn.addEventListener("click", () => elementToggleFunc(sidebar));
}

// Page navigation logic
navigationLinks.forEach(link => {
    link.addEventListener("click", function() {
        const targetPageName = this.dataset.pageTarget.toLowerCase();   


        pages.forEach(page => {
            const isTargetPage = page.dataset.page === targetPageName;
            page.classList.toggle("active", isTargetPage);
        });

        navigationLinks.forEach(navLink => {
            const isActive = navLink === this;
            navLink.classList.toggle("active", isActive);
        });

        // Scroll to the top when navigating
        window.scrollTo(0, 0); 
    });
});

/**
 * =================================
 * 🌙 THEME TOGGLE
 * =================================
 */

const themeToggleBtn = document.getElementById('theme-toggle');
const themeToggleIcon = document.getElementById('theme-toggle-icon');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');

const setTheme = (mode) => {
    const isLight = mode === 'light';
    document.body.classList.toggle('light-mode', isLight);
    themeToggleIcon.textContent = isLight ? 'Visibility mode 🌙' : 'Visibility mode 🌞';
    localStorage.setItem('theme', mode);
}

// Initial theme setup
const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
setTheme(initialTheme);

// Toggle on click
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const newMode = document.body.classList.contains('light-mode') ? 'dark' : 'light';
        setTheme(newMode);
    });
}

/**
 * =================================
 * ✨ TYPED.JS ANIMATED TEXT
 * =================================
 */

document.addEventListener("DOMContentLoaded", function () {
    const typingElement = document.querySelector('.typing-text');
    if (typingElement && typeof Typed !== 'undefined') { // Check if Typed.js is loaded
        try {
            new Typed(typingElement, {
                strings: ["Hi! I’m Akshita, running on logic 🧠, caffeine ☕, and Git commits 💻 — in that order."],
                typeSpeed: 50,
                backSpeed: 25,
                showCursor: false,
                loop: true
            });
        } catch (e) {
            console.warn("Typed.js failed to initialize:", e);
        }
    }
});

/**
 * =================================
 * 📁 PORTFOLIO FILTERING
 * =================================
 */

const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]"); // Note: typo fixed from 'data-selecct-value' to 'data-select-value' for consistency, but kept original for direct compatibility: data-selecct-value
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

// Function to handle filtering logic
const filterFunc = (selectedValue) => {
    filterItems.forEach(item => {
        const itemCategory = item.dataset.category.toLowerCase();
        const shouldShow = selectedValue === "all" || selectedValue === itemCategory;
        item.classList.toggle("active", shouldShow);
    });
}

// Custom select (mobile) toggle
if (select) {
    select.addEventListener("click", () => elementToggleFunc(select));
}

// Custom select item click handling
selectItems.forEach(item => {
    item.addEventListener("click", function() {
        const selectedValue = this.innerText.toLowerCase();
        if (selectValue) selectValue.innerText = this.innerText;
        if (select) elementToggleFunc(select);
        filterFunc(selectedValue);
    });
});

// Filter button (large screen) click handling
let lastClickedBtn = filterBtn[0];

filterBtn.forEach(btn => {
    btn.addEventListener("click", function() {
        const selectedValue = this.innerText.toLowerCase();
        if (selectValue) selectValue.innerText = this.innerText;
        
        filterFunc(selectedValue);

        // Update active button state
        if (lastClickedBtn) lastClickedBtn.classList.remove("active");
        this.classList.add("active");
        lastClickedBtn = this;
    });
});

/**
 * =================================
 * 💬 TESTIMONIAL MODAL
 * =================================
 */

const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// Modal toggle utility function
const testimonialsModalFunc = () => {
    if (modalContainer) modalContainer.classList.toggle("active");
    if (overlay) overlay.classList.toggle("active");
}

testimonialsItem.forEach(item => {
    item.addEventListener("click", function() {
        // Safely extract content and populate modal
        const avatar = this.querySelector("[data-testimonials-avatar]");
        const title = this.querySelector("[data-testimonials-title]");
        const text = this.querySelector("[data-testimonials-text]");

        if (modalImg && avatar) modalImg.src = avatar.src;
        if (modalImg && avatar) modalImg.alt = avatar.alt;
        if (modalTitle && title) modalTitle.innerHTML = title.innerHTML;
        if (modalText && text) modalText.innerHTML = text.innerHTML;

        testimonialsModalFunc();
    });
});

// Modal close events
if (modalCloseBtn) modalCloseBtn.addEventListener("click", testimonialsModalFunc);
if (overlay) overlay.addEventListener("click", testimonialsModalFunc);

/**
 * =================================
 * 📄 CODE CARD SNIPPETS
 * =================================
 */

document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
        const codeElement = btn.parentElement.querySelector('code');
        if (codeElement) {
            const code = codeElement.innerText;
            try {
                await navigator.clipboard.writeText(code);
                btn.textContent = '✅ Copied';
            } catch (err) {
                console.error('Failed to copy text: ', err);
                btn.textContent = '❌ Failed';
            }
            setTimeout(() => (btn.textContent = '📋 Copy'), 1500);
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".reveal-btn").forEach(btn => {
        btn.addEventListener("click", function () {
            const container = btn.closest(".flip-container");
            if (container) {
                container.classList.toggle("flipped");
            }
        });
    });
});

/**
 * =================================
 * 📧 CONTACT FORM HANDLING
 * =================================
 */

const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector('.form-btn');
const paperPlaneIcon = formBtn ? formBtn.querySelector('ion-icon') : null;
const toast = document.getElementById('toast');

// Toast message function (moved up for better access)
const showToast = (message) => {
    if (toast) {
        toast.textContent = message;
        toast.classList.remove('hidden');
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            toast.classList.add('hidden');
        }, 3000);
    }
}

// Input validation logic
const validateInput = (input) => {
    // Note: nextElementSibling for error message is fragile. 
    // Consider using a specific data attribute for the error element.
    const errorMsg = input.nextElementSibling;
    let isValid = input.validity.valid;
    
    if (!isValid) {
        if (input.validity.valueMissing) {
            if (errorMsg) errorMsg.textContent = 'This field is required';
        } else if (input.validity.typeMismatch) {
            if (errorMsg) errorMsg.textContent = 'Enter a valid email';
        }
    } else {
        if (errorMsg) errorMsg.textContent = '';
    }
    return isValid;
}

// Enable/Disable button based on all inputs
formInputs.forEach(input => {
    input.addEventListener("input", () => {
        const allValid = Array.from(formInputs).every(validateInput);
        if (formBtn) formBtn.disabled = !allValid;
    });
});

// Form submission handler
if (form) {
    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Re-validate everything on submit
        let allValid = Array.from(formInputs).every(validateInput);
        if (!allValid) return;

        // Start animation and indicate sending
        if (formBtn) {
            formBtn.classList.add("animate");
            setTimeout(() => { formBtn.innerText = "Sending..."; }, 100);
        }
        if (paperPlaneIcon) {
            paperPlaneIcon.style.transform = 'translateX(100vw)';
            paperPlaneIcon.style.transition = 'transform 2s ease-in-out';
        }

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });

            // Stop animation and reset icon position
            setTimeout(() => {
                if (paperPlaneIcon) paperPlaneIcon.style.transform = 'translateX(0)';
                if (formBtn) formBtn.classList.remove("animate");
            }, 2000);

            if (response.ok) {
                if (formBtn) {
                    formBtn.innerText = "Message Sent";
                    formBtn.setAttribute("disabled", "");
                }
                showToast("Your message has been sent!");
                form.reset();
                // Re-validate to re-enable button if inputs are now valid (empty fields will disable it)
                Array.from(formInputs).every(validateInput); 
            } else {
                if (formBtn) formBtn.innerText = "Send Message"; // Reset button text on failure
                showToast("There was a problem submitting your form.");
            }
        } catch (error) {
            // Stop animation and reset icon position
            setTimeout(() => {
                if (paperPlaneIcon) paperPlaneIcon.style.transform = 'translateX(0)';
                if (formBtn) {
                    formBtn.classList.remove("animate");
                    formBtn.innerText = "Send Message"; // Reset button text on network error
                }
            }, 2000);
            showToast("Network error. Please try again.");
        }
    });
}

/**
 * =================================
 * ⬇️ RESUME DOWNLOAD BUTTON
 * =================================
 * Note: This section relies heavily on the 'gsap' (GreenSock) library and 
 * the 'Elastic' ease which must be loaded separately in the HTML.
 */

const RESUME_PATH = 'files/Akshita-Resume.pdf';

// SVG utility functions (kept as is for animation logic)
function getPoint(point, i, a, smoothing) {
    let cp = (current, previous, next, reverse) => {
        let p = previous || current,
            n = next || current,
            o = {
                length: Math.sqrt(Math.pow(n[0] - p[0], 2) + Math.pow(n[1] - p[1], 2)),
                angle: Math.atan2(n[1] - p[1], n[0] - p[0])
            },
            angle = o.angle + (reverse ? Math.PI : 0),
            length = o.length * smoothing;
        return [current[0] + Math.cos(angle) * length, current[1] + Math.sin(angle) * length];
    },
    cps = cp(a[i - 1], a[i - 2], point, false),
    cpe = cp(point, a[i - 1], a[i + 1], true);
    return `C ${cps[0]},${cps[1]} ${cpe[0]},${cpe[1]} ${point[0]},${point[1]}`;
}

function getPath(update, smoothing, pointsNew) {
    let points = pointsNew ? pointsNew : [
        [4, 12],
        [12, update],
        [20, 12]
    ],
    d = points.reduce((acc, point, i, a) => i === 0 ? `M ${point[0]},${point[1]}` : `${acc} ${getPoint(point, i, a, smoothing)}`, '');
    return `<path d="${d}" />`;
}

// Resume button setup
document.querySelectorAll('.resume-button').forEach(button => {
    const duration = 3000;
    const svg = button.querySelector('svg');

    // Check for GSAP dependency before proceeding with complex animation setup
    if (typeof gsap === 'undefined' || !svg) {
        console.warn("GSAP or SVG element not found for resume button animation. Defaulting to simple download.");
        // Simple click handler for download if animation dependencies are missing
        button.addEventListener('click', e => {
            e.preventDefault();
            const a = document.createElement('a');
            a.href = RESUME_PATH;
            a.download = 'Akshita_Resume.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });
        return; // Stop execution for this button if dependencies are missing
    }


    const svgPath = new Proxy({ y: 20, smoothing: 0 }, {
        set(target, key, value) {
            target[key] = value;
            if(target.y !== null && target.smoothing !== null) {
                // Throttle this or use requestAnimationFrame for smoother updates, 
                // but relying on GSAP to handle the timing for now.
                svg.innerHTML = getPath(target.y, target.smoothing, null);
            }
            return true;
        },
        get(target, key) {
            return target[key];
        }
    });

    button.style.setProperty('--duration', duration);

    // Initial SVG state set via Proxy default values
    svg.innerHTML = getPath(svgPath.y, svgPath.smoothing, null); 

    button.addEventListener('click', e => {
        e.preventDefault();

        // Direct open/download click
        if (e.target.classList.contains('open-file')) {
            const a = document.createElement('a');
            a.href = RESUME_PATH;
            a.download = 'Akshita_Resume.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            return;
        }

        if(!button.classList.contains('loading')) {

            button.classList.add('loading');

            // Animation sequence (requires GSAP and Elastic ease)
            gsap.to(svgPath, {
                smoothing: .3,
                duration: duration * .065 / 1000
            });

            gsap.to(svgPath, {
                y: 12,
                duration: duration * .265 / 1000,
                delay: duration * .065 / 1000,
                ease: Elastic.easeOut.config(1.12, .4),
                onComplete: () => {
                    // Start download after animation finishes
                    const a = document.createElement('a');
                    a.href = RESUME_PATH;
                    a.download = 'Akshita_Resume.pdf';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                }
            });

            // Change to checkmark icon halfway through
            setTimeout(() => {
                svg.innerHTML = getPath(0, 0, [
                    [3, 14],
                    [8, 19],
                    [21, 6]
                ]);
            }, duration / 2);

            // Reset state after full duration
            setTimeout(() => {
                button.classList.remove('loading');
                svgPath.y = 20;
                svgPath.smoothing = 0;
            }, duration);
        }
        
    });
    
});