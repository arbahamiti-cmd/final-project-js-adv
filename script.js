
// =========================================
// 1. DESTINATION SLIDESHOW
// =========================================

// Get all destination slides
const slides = document.querySelectorAll(".hero-slide");

// Store the current slide number
let currentSlide = 0;

// Time between slides (milliseconds)
// =========================================
// 1. DESTINATION SLIDESHOW
// =========================================

const slides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;

const slideInterval = 6000;


// Change the active destination
function changeSlide() {

    let oldSlide = slides[currentSlide];

    oldSlide.classList.remove("active");
    oldSlide.classList.add("previous");


    // Move to the next slide
    currentSlide++;

    // Restart after the last destination
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    let newSlide = slides[currentSlide];

    newSlide.classList.remove("previous");
    newSlide.classList.add("active");


    // Remove the previous class after the transition
    setTimeout(function () {

        oldSlide.classList.remove("previous");

    }, 1900);

}


// Automatically change the slide every 6 seconds
if (slides.length > 1) {
    setInterval(changeSlide, slideInterval);
}


// =========================================
// 2. MOBILE HAMBURGER MENU
// =========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// Open and close the menu
menuToggle.addEventListener("click", function () {

    menuToggle.classList.toggle("open");
    navLinks.classList.toggle("open");

    let isOpen = menuToggle.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close the menu after choosing a page
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        menuToggle.classList.remove("open");
        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close the menu when returning to desktop size
window.addEventListener("resize", function () {

    if (window.innerWidth > 650) {

        menuToggle.classList.remove("open");
        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});

const slideInterval = 6000;


// Function to change the destination
function changeSlide() {

    // Get the current slide
    let oldSlide = slides[currentSlide];

    // Remove the active class
    oldSlide.classList.remove("active");

    // Add the previous class for the fading animation
    oldSlide.classList.add("previous");


    // Move to the next slide
    currentSlide++;

    // Return to the first slide after the last one
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    // Get the next slide
    let newSlide = slides[currentSlide];

    // Remove old animation class
    newSlide.classList.remove("previous");

    // Activate the new slide
    newSlide.classList.add("active");


    // Clean up the old slide after the animation
    setTimeout(function () {

        oldSlide.classList.remove("previous");

    }, 1900);

}


// Automatically change slides every 6 seconds
setInterval(changeSlide, slideInterval);


// =========================================
// 2. MOBILE HAMBURGER MENU
// =========================================

// Get the menu elements
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// Open and close the menu when clicked
menuToggle.addEventListener("click", function () {

    // Toggle the open class
    menuToggle.classList.toggle("open");
    navLinks.classList.toggle("open");

    // Check whether the menu is open
    let isOpen = menuToggle.classList.contains("open");

    // Update accessibility information
    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close the menu after clicking a navigation link
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        menuToggle.classList.remove("open");
        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close the menu if the screen becomes larger
window.addEventListener("resize", function () {

    if (window.innerWidth > 650) {

        menuToggle.classList.remove("open");
        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});
