 
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");

    menuToggle.textContent =
        nav.classList.contains("open") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});

// SCROLL ANIMATIONS
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// ACTIVE NAVIGATION
const sections = document.querySelectorAll("main section, body > section");
const navLinks = document.querySelectorAll("nav a");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach(section => {
    sectionObserver.observe(section);
});

// FOOTER YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// 3D MOUSE MOVEMENT
const avatar = document.querySelector(".avatar-area");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    avatar.addEventListener("mousemove", (event) => {
        const rect = avatar.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        const character = avatar.querySelector(".avatar");

        character.style.transform =
            `rotateY(${x * 18}deg) rotateX(${-y * 12}deg)`;
    });

    avatar.addEventListener("mouseleave", () => {
        avatar.querySelector(".avatar").style.transform = "";
    });
}
