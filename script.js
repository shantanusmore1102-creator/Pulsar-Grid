const toggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (toggle && navigation) {
    toggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        toggle.classList.toggle("open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("menu-open", isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            toggle.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        });
    });
}

document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
});

document.querySelectorAll(".menu-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        const category = tab.dataset.category;

        document.querySelectorAll(".menu-tab").forEach((item) => {
            item.classList.toggle("active", item === tab);
            item.setAttribute("aria-selected", String(item === tab));
        });

        document.querySelectorAll(".menu-item").forEach((item) => {
            item.classList.toggle("hidden", category !== "all" && item.dataset.category !== category);
        });
    });
});

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = contactForm.elements.name.value.trim();
        const email = contactForm.elements.email.value.trim();
        const message = contactForm.elements.message.value.trim();

        if (!name || !email || !message) {
            formMessage.textContent = "Please complete your name, email, and message.";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            formMessage.textContent = "Please enter a valid email address.";
            return;
        }

        formMessage.textContent = `Thanks, ${name}! This static demo has validated your message.`;
        contactForm.reset();
    });
}
