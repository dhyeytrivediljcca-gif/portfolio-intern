console.log("JavaScript is connected!");
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("hidden");

    const isOpen = !navMenu.classList.contains("hidden");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link
const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.add("hidden");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

const themeToggle = document.querySelector("#theme-toggle");

// Get saved theme
const savedTheme = localStorage.getItem("theme") || "light";

// Apply saved theme
document.documentElement.classList.toggle("dark", savedTheme === "dark");

// Update button text
themeToggle.textContent =
    savedTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

// Toggle theme
themeToggle.addEventListener("click", function () {

    const isDark = document.documentElement.classList.toggle("dark");

    const newTheme = isDark ? "dark" : "light";

    localStorage.setItem("theme", newTheme);

    themeToggle.textContent =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

});
const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const formSuccess = document.querySelector("#form-success");

// Form submit event
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formSuccess.textContent = "";

    let isValid = true;

    // Name validation
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Message validation
    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    } else if (message.length < 20) {
        messageError.textContent =
            `Message must contain at least 20 characters. You entered ${message.length}.`;
        isValid = false;
    }

    // Final result
    if (isValid) {
        formSuccess.textContent =
            "Thank you! Your form has passed validation.";

        contactForm.reset();
    }

});
