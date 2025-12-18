// =========================
// SCROLL REVEAL EFFECT
// =========================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    {
        threshold: 0.2, // reveal when 20% is visible
    }
);

revealElements.forEach((el) => revealObserver.observe(el));

// =========================
// HAMBURGER MENU TOGGLE
// =========================

const hamburgerMenu = document.getElementById("hamburger");
const navMenuElement = document.getElementById("nav-menu");

// Toggle function
function toggleMenu() {
    hamburgerMenu.classList.toggle("active");
    navMenuElement.classList.toggle("open");
}

// Open/Close when clicking hamburger
hamburgerMenu.addEventListener("click", toggleMenu);

// Close menu when clicking a link
document.querySelectorAll("#nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
        hamburgerMenu.classList.remove("active");
        navMenuElement.classList.remove("open");
    });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!hamburgerMenu.contains(e.target) && !navMenuElement.contains(e.target)) {
        hamburgerMenu.classList.remove("active");
        navMenuElement.classList.remove("open");
    }
});

// Close menu with ESC key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        hamburgerMenu.classList.remove("active");
        navMenuElement.classList.remove("open");
    }
});

