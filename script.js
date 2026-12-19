// Smoothly scroll to the Featured Products section.
var shopButton = document.querySelector(".button-primary");
var productsSection = document.querySelector("#products");

shopButton.addEventListener("click", function (event) {
    event.preventDefault();
    productsSection.scrollIntoView({
        behavior: "smooth"
    });
});

// Open and close the mobile navigation menu.
var menuButton = document.querySelector(".menu-toggle");
var navLinks = document.querySelector("#nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    var menuIsOpen = navLinks.classList.contains("active");
    menuButton.setAttribute("aria-expanded", menuIsOpen);
});

// Close the menu when a navigation link is clicked.
var links = navLinks.querySelectorAll("a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
    });
});