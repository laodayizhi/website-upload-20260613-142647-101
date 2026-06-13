const mobileButton = document.querySelector(".mobile-menu-button");
const mobilePanel = document.querySelector(".mobile-panel");

if (mobileButton && mobilePanel) {
    mobileButton.addEventListener("click", () => {
        const isOpen = mobileButton.getAttribute("aria-expanded") === "true";
        mobileButton.setAttribute("aria-expanded", String(!isOpen));
        mobilePanel.hidden = isOpen;
        document.body.classList.toggle("menu-open", !isOpen);
    });
}

document.querySelectorAll("[data-search-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
        const input = form.querySelector("input[name='q']");
        const value = input ? input.value.trim() : "";
        if (!value) {
            event.preventDefault();
            window.location.href = "./search.html";
        }
    });
});

const hero = document.querySelector("[data-hero]");

if (hero) {
    const slides = Array.from(hero.querySelectorAll(".hero-slide"));
    const dots = Array.from(hero.querySelectorAll(".hero-dot"));
    const previous = hero.querySelector("[data-hero-prev]");
    const next = hero.querySelector("[data-hero-next]");
    let current = 0;
    let timer = null;

    const showSlide = (index) => {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
            slide.classList.toggle("is-active", slideIndex === current);
        });
        dots.forEach((dot, dotIndex) => {
            dot.classList.toggle("is-active", dotIndex === current);
            dot.setAttribute("aria-current", dotIndex === current ? "true" : "false");
        });
    };

    const start = () => {
        window.clearInterval(timer);
        timer = window.setInterval(() => showSlide(current + 1), 5000);
    };

    previous && previous.addEventListener("click", () => {
        showSlide(current - 1);
        start();
    });

    next && next.addEventListener("click", () => {
        showSlide(current + 1);
        start();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            start();
        });
    });

    showSlide(0);
    start();
}

document.querySelectorAll("[data-card-filter]").forEach((input) => {
    const target = document.querySelector(input.getAttribute("data-card-filter"));
    if (!target) {
        return;
    }

    const cards = Array.from(target.querySelectorAll("[data-filter-text]"));

    input.addEventListener("input", () => {
        const value = input.value.trim().toLowerCase();
        cards.forEach((card) => {
            const content = card.getAttribute("data-filter-text").toLowerCase();
            card.hidden = value && !content.includes(value);
        });
    });
});
