// Animation au scroll
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Bouton contact
const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", () => {
    window.location.href = "mailto:layebangalykaba2024@gmail.com";
});
