

/* MOBILE NAVIGATION */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("open");

    menuBtn.innerHTML = nav.classList.contains("open")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

/* CLOSE MOBILE MENU AFTER CLICK */

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});

/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
);

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});

/* SKILL CARD CLICK + ICON ROTATION */

document.querySelectorAll(".skill").forEach(skill => {

    skill.addEventListener("click", () => {

        /* Toggle gold active colour */
        skill.classList.toggle("active");

        /* Restart card click animation */
        skill.classList.remove("clicked");

        void skill.offsetWidth;

        skill.classList.add("clicked");

        /* Rotate clicked skill icon */
        const icon = skill.querySelector(".skill-icon i");

        icon.classList.remove("spin");

        void icon.offsetWidth;

        icon.classList.add("spin");

    });

});

/* REMOVE ICON ANIMATION CLASS AFTER ANIMATION */

document.querySelectorAll(".skill-icon i").forEach(icon => {

    icon.addEventListener("animationend", (event) => {

        if (event.animationName === "skillSpin") {
            icon.classList.remove("spin");
        }

    });

});

/* CLICK PROJECT STACK AREA - GOLD COLOUR */

document.querySelectorAll(".stack-area").forEach(stackArea => {

    stackArea.addEventListener("click", (event) => {

        event.stopPropagation();

        stackArea.classList.toggle("active");

    });

});
document.addEventListener("DOMContentLoaded", () => {

    const animateElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .edu-card"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            } else {
                entry.target.classList.remove("show");
            }

        });

    }, {
        threshold: 0.15
    });

    animateElements.forEach((element) => {
        observer.observe(element);
    });

});

