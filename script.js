
// ==========================================
// HIMMELBLUE RESORTS & CLUB
// Main JavaScript
// ==========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});


// Close mobile menu after clicking a navigation link

document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// 2. SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


// Apply animation to all reveal elements

document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


// 3. IMAGE GALLERY LIGHTBOX

const lightbox = document.getElementById("lightbox");

const lightboxImage = lightbox.querySelector("img");


// Open image when clicking gallery item

document.querySelectorAll(".gallery-photo").forEach(photo => {

    photo.addEventListener("click", () => {

        const imagePath = photo.dataset.full;

        const imageAlt = photo.querySelector("img").alt;

        lightboxImage.src = imagePath;

        lightboxImage.alt = imageAlt;

        lightbox.classList.add("open");

        lightbox.setAttribute("aria-hidden", "false");

    });

});


// Close lightbox function

function closeLightbox() {

    lightbox.classList.remove("open");

    lightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";

}


// Close using close button

lightbox.querySelector(".lightbox-close")
    .addEventListener("click", closeLightbox);


// Close when clicking outside the image

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// Close using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeLightbox();

    }

});


// 4. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 5. ENQUIRY FORM HANDLING

const enquiryForm = document.getElementById("enquiryForm");

const formFeedback = document.getElementById("formFeedback");


enquiryForm.addEventListener("submit", event => {

    // Prevent default page refresh

    event.preventDefault();


    // Validate form

    if (!enquiryForm.reportValidity()) {

        return;

    }


    // Get form values

    const formData = new FormData(enquiryForm);

    const name = formData.get("name");

    const phone = formData.get("phone");

    const interest = formData.get("interest");

    const message = formData.get("message");


    // Display confirmation message

    formFeedback.textContent =
        `Thank you ${name}! Your enquiry details are ready. ` +
        "Please connect this form to a backend or email service " +
        "to receive the enquiry.";

    formFeedback.classList.add("submitted");


    // Log enquiry details for development

    console.log("Himmelblue Enquiry:");

    console.log({
        name: name,
        phone: phone,
        interest: interest,
        message: message
    });

});


// 6. SMOOTH SCROLL FOR INTERNAL LINKS

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// ==========================================
// END OF HIMMELBLUE JAVASCRIPT
// ==========================================
