/* WANDERLY - JavaScript for all four pages */

document.addEventListener("DOMContentLoaded", function () {

    // 1. Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {
        menuToggle.classList.toggle("open");
        navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", navLinks.classList.contains("open"));
    });

    // 2. Home page slideshow
    const slides = document.querySelectorAll(".hero-slide");
    let currentSlide = 0;

    if (slides.length > 1) {
        setInterval(function () {
            slides[currentSlide].classList.remove("active");
            currentSlide++;

            if (currentSlide >= slides.length) {
                currentSlide = 0;
            }

            slides[currentSlide].classList.add("active");
        }, 6000);
    }

    // 3. Home page destination carousel
    const galleryTrack = document.getElementById("galleryTrack");
    const galleryPrev = document.getElementById("galleryPrev");
    const galleryNext = document.getElementById("galleryNext");
    const galleryCounter = document.getElementById("galleryCounter");

    // Only the home page has a gallery.
    if (galleryTrack) {
        const cards = galleryTrack.querySelectorAll(".gallery-card");
        let galleryIndex = 0;

        function updateGallery() {
            let visibleCards = 3;

            if (window.innerWidth <= 650) {
                visibleCards = 1;
            } else if (window.innerWidth <= 900) {
                visibleCards = 2;
            }

            let maxIndex = cards.length - visibleCards;

            if (galleryIndex > maxIndex) {
                galleryIndex = maxIndex;
            }

            // Move the gallery to the selected card.
            let distance = cards[galleryIndex].offsetLeft - cards[0].offsetLeft;
            galleryTrack.style.transform = "translateX(-" + distance + "px)";
            galleryCounter.textContent = (galleryIndex + 1) + " / " + cards.length;

            galleryPrev.disabled = galleryIndex === 0;
            galleryNext.disabled = galleryIndex === maxIndex;
        }

        galleryNext.addEventListener("click", function () {
            galleryIndex++;
            updateGallery();
        });

        galleryPrev.addEventListener("click", function () {
            if (galleryIndex > 0) {
                galleryIndex--;
                updateGallery();
            }
        });

        window.addEventListener("resize", updateGallery);
        updateGallery();
    }

    // A country link opens Places at the beginning with that guide first.
    const placesList = document.getElementById("placesList");
    if (placesList) {
        const selected = new URLSearchParams(window.location.search).get("destination");
        const card = Array.from(placesList.querySelectorAll(".place-card")).find(item => item.id === selected);
        if (card) {
            placesList.prepend(card);
            card.querySelector("img").loading = "eager";
        }
    }

    // 4. Ticket search and filters
    const ticketSearch = document.getElementById("ticketSearch");
    if (ticketSearch) {
        const tickets = document.querySelectorAll(".ticket-card");
        const ticketCount = document.getElementById("ticketCount");
        const noTickets = document.getElementById("noTickets");
        const destination = document.getElementById("ticketDestination");
        const transport = document.getElementById("ticketTransport");
        const params = new URLSearchParams(window.location.search);
        if ([...destination.options].some(option => option.value === params.get("destination"))) {
            destination.value = params.get("destination");
        }
        const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
        function updateTickets() {
            const words = normalize(ticketSearch.value).split(/\s+/).filter(Boolean);
            let count = 0;
            tickets.forEach(ticket => {
                const mode = ticket.dataset.transport;
                const aliases = mode === "plane" ? "flight flights airplane fly air" : mode === "bus" ? "coach road" : "rail railway";
                const ticketText = normalize(ticket.querySelector("h2").textContent + " " + ticket.querySelector(".ticket-type").textContent + " " + aliases);
                const found = (!destination.value || destination.value === ticket.dataset.destination) &&
                    (!transport.value || transport.value === mode) && words.every(word => ticketText.includes(word));
                ticket.hidden = !found;
                if (found) count++;
            });
            ticketCount.textContent = count + (count === 1 ? " travel option" : " travel options");
            noTickets.hidden = count !== 0;
        }
        ticketSearch.addEventListener("input", updateTickets);
        destination.addEventListener("change", updateTickets);
        transport.addEventListener("change", updateTickets);
        document.getElementById("resetTickets").addEventListener("click", function () {
            ticketSearch.value = destination.value = transport.value = "";
            updateTickets();
        });
        updateTickets();
    }

    // 5. Contact form validation
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        const firstName = document.getElementById("firstName");
        const lastName = document.getElementById("lastName");
        const email = document.getElementById("contactEmail");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");
        const feedback = document.getElementById("contactFeedback");

        // Pre-fill an inquiry when arriving from a specific travel option.
        const params = new URLSearchParams(window.location.search);
        const countries = ["austria", "switzerland", "belgium", "germany", "france", "italy"];
        const modes = ["plane", "bus", "train"];
        const country = params.get("destination");
        const mode = params.get("transport");
        if (countries.includes(country) && modes.includes(mode)) {
            const name = country.charAt(0).toUpperCase() + country.slice(1);
            subject.value = "Travel inquiry: Kosovo to " + name + " by " + mode;
        }


        // This pattern allows letters (including Albanian letters),
        // spaces, apostrophes and hyphens, but not numbers.
        const namePattern = /^[a-zA-Z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF '-]+$/;
        const letterPattern = /[a-zA-Z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        function showError(field, error) {
            feedback.textContent = error;
            feedback.style.color = "#a13b2d";
            field.focus();
        }

        contactForm.addEventListener("submit", function (event) {
            // Stop the form from reloading the page.
            event.preventDefault();

            // HTML required and type="email" also check the form.
            if (!namePattern.test(firstName.value.trim()) || !letterPattern.test(firstName.value)) {
                showError(firstName, "Please enter a first name using letters, not numbers.");
            } else if (!namePattern.test(lastName.value.trim()) || !letterPattern.test(lastName.value)) {
                showError(lastName, "Please enter a last name using letters, not numbers.");
            } else if (!emailPattern.test(email.value.trim())) {
                showError(email, "Please enter a valid email, such as name@example.com.");
            } else if (subject.value.trim() === "") {
                showError(subject, "Please enter a subject.");
            } else if (message.value.trim() === "") {
                showError(message, "Please write a message.");
            } else {
                feedback.textContent = "Your form is valid! This is a demo, so no message was sent.";
                feedback.style.color = "#414b35";
                contactForm.reset();
            }
        });

        // Clear old feedback when a field changes.
        contactForm.addEventListener("input", function () {
            feedback.textContent = "";
        });
    }

    // 6. Home page newsletter (demo)
    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const newsletterEmail = document.getElementById("newsletterEmail");
            const newsletterFeedback = document.getElementById("newsletterFeedback");

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.value)) {
                newsletterFeedback.textContent = "Please enter a valid email address.";
            } else {
                newsletterFeedback.textContent = "Your email is valid! No subscription was created in this demo.";
                newsletterForm.reset();
            }
        });
    }
});
