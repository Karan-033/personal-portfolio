// ==============================
// 1. SELECT HTML ELEMENTS
// ==============================

const themeToggle = document.getElementById("theme-toggle");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");


// ==============================
// 2. THEME MANAGEMENT
// ==============================

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme", theme
    );

    themeToggle.textContent =
        theme === "dark" ? "Light Mode" : "Dark Mode";

    localStorage.setItem("portfolio-theme", theme);
}


// Load previously saved theme

const savedTheme =
    localStorage.getItem("portfolio-theme");

applyTheme(savedTheme === "light" ? "light" : "dark");


// Switch theme when button is clicked

themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

});


// ==============================
// 3. MOBILE NAVIGATION
// ==============================

function closeMenu() {

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.textContent = "☰";
}


menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded", String(isOpen)
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a")
    .forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });


// Close menu when Escape is pressed

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// ==============================
// 4. CONTACT FORM
// ==============================

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();


    if (!name || !email || !message) {

        formStatus.textContent =
            "Please fill in all fields.";

        return;
    }


    // Backend integration will be added later.

    formStatus.textContent =
        "Validation successful. Message delivery " +
        "will be available after backend integration.";

});


// ==============================
// 5. DYNAMIC FOOTER YEAR
// ==============================

document.getElementById("year").textContent =
    new Date().getFullYear();