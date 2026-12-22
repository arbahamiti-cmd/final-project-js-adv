/* =========================================
   WANDERLY — HOMEPAGE JAVASCRIPT
   1. Hero slideshow
   2. Mobile navigation
   3. Destination photo carousel
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. AUTOMATIC HERO SLIDESHOW
    ===================================== */

    const slides = Array.from(
        document.querySelectorAll(".hero-slide")
    );

    let currentSlide = slides.findIndex(function (slide) {
        return slide.classList.contains("active");
    });

    if (currentSlide < 0 && slides.length > 0) {
        currentSlide = 0;
        slides[0].classList.add("active");
    }

    const slideInterval = 6000;
    let slideTimer = null;

    function changeSlide() {

        if (slides.length < 2) return;

        const oldSlide = slides[currentSlide];
        const nextIndex = (currentSlide + 1) % slides.length;
        const newSlide = slides[nextIndex];

        oldSlide.classList.remove("active");
        oldSlide.classList.add("exit-left");

        newSlide.classList.remove("exit-left");
        newSlide.classList.add("active");

        currentSlide = nextIndex;

        window.setTimeout(function () {
            oldSlide.classList.remove("exit-left");
        }, 1250);
    }

    function startSlideshow() {

        if (slides.length > 1 && !slideTimer) {
            slideTimer = window.setInterval(
                changeSlide,
                slideInterval
            );
        }
    }

    const reduceMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
        startSlideshow();
    }


    /* =====================================
       2. MOBILE HAMBURGER NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function closeMenu() {

            menuToggle.classList.remove("open");
            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }

        menuToggle.addEventListener("click", function () {

            const isOpen = !navLinks.classList.contains("open");

            menuToggle.classList.toggle("open", isOpen);
            navLinks.classList.toggle("open", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );
        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        window.addEventListener("resize", function () {

            if (window.innerWidth > 650) {
                closeMenu();
            }

        });
    }


    /* =====================================
       3. DESTINATION PHOTO CAROUSEL
    ===================================== */

    const galleryTrack = document.getElementById("galleryTrack");
    const galleryViewport = document.querySelector(".gallery-viewport");
    const galleryNext = document.getElementById("galleryNext");
    const galleryPrev = document.getElementById("galleryPrev");

    if (
        galleryTrack &&
        galleryViewport &&
        galleryNext &&
        galleryPrev
    ) {

        const cards = Array.from(
            galleryTrack.querySelectorAll(".gallery-card")
        );

        let galleryIndex = 0;
        let resizeTimer = null;

        function getVisibleCards() {

            if (window.innerWidth <= 650) {
                return 1;
            }

            if (window.innerWidth <= 900) {
                return 2;
            }

            return 3;
        }

        function getMaxIndex() {

            return Math.max(
                0,
                cards.length - getVisibleCards()
            );
        }

        function updateGallery() {

            if (cards.length === 0) return;

            const maxIndex = getMaxIndex();

            galleryIndex = Math.max(
                0,
                Math.min(galleryIndex, maxIndex)
            );

            const firstCard = cards[0];
            const selectedCard = cards[galleryIndex];

            /*
             * Measure the actual distance between cards.
             * This accounts for card width and CSS gaps.
             */

            const firstPosition =
                firstCard.getBoundingClientRect().left;

            const selectedPosition =
                selectedCard.getBoundingClientRect().left;

            const distance = selectedPosition - firstPosition;

            galleryTrack.style.transform =
                `translate3d(-${distance}px, 0, 0)`;

            galleryPrev.disabled = galleryIndex === 0;
            galleryNext.disabled = galleryIndex === maxIndex;
        }

        galleryNext.addEventListener("click", function () {

            if (galleryIndex < getMaxIndex()) {
                galleryIndex++;
                updateGallery();
            }

        });

        galleryPrev.addEventListener("click", function () {

            if (galleryIndex > 0) {
                galleryIndex--;
                updateGallery();
            }

        });

        window.addEventListener("resize", function () {

            window.clearTimeout(resizeTimer);

            resizeTimer = window.setTimeout(function () {
                updateGallery();
            }, 150);

        });

        /*
         * Recalculate after images load.
         */

        cards.forEach(function (card) {

            const image = card.querySelector("img");

            if (image && !image.complete) {

                image.addEventListener(
                    "load",
                    updateGallery,
                    { once: true }
                );

            }

        });

        updateGallery();

    } else {

        console.warn(
            "Wanderly carousel: one or more gallery elements are missing."
        );

    }

});