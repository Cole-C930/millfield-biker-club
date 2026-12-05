// Check If Carousel Exists
if (document.getElementById("carouselImage")) {

    // Motorcycle Carousel Images
    let images = [
        "images/classic-bike.jpg",
        "images/vintage-bike.jpg",
        "images/antique-bike.jpg"
    ];

    // Preload Carousel Images
    for (let i = 0; i < images.length; i++) {
        let preloadimage = new Image();
        preloadimage.src = images[i];
    }

    // Current Carousel Image
    let currentImage = 0;

    // Carousel Image Descriptions
    let imageDescriptions = [
        "Black motorcycle at sunset",
        "Vintage BMW motorcycle against a brick wall",
        "Historic BMW motorcycle with a brown leather saddle"
    ];

    // Display Current Carousel Image
    function showImage() {
        document.getElementById("carouselImage").src = images[currentImage];
        document.getElementById("carouselImage").alt = imageDescriptions[currentImage];

        // Carousel Text Visibility
        if (currentImage === 0) {
            document.querySelector(".carousel-text").style.visibility = "visible";
        } else {
            document.querySelector(".carousel-text").style.visibility = "hidden";
        }

        // Adjust Carousel Image Positions
        if (currentImage === 2) {
            document.getElementById("carouselImage").style.objectPosition = "center 50%";
        } else if (currentImage === 1) {
            document.getElementById("carouselImage").style.objectPosition = "center 52%";
        } else {
            document.getElementById("carouselImage").style.objectPosition = "center";
        }

        // Update Active Indicator Dot
        for (let i = 0; i < dots.length; i++) {
            if (i === currentImage) {
                dots[i].classList.add("active");
                dots[i].setAttribute("aria-pressed", "true");
            } else {
                dots[i].classList.remove("active");
                dots[i].setAttribute("aria-pressed", "false");
            }
        }
    }

    // Next Image
    document.getElementById("nextButton").addEventListener("click", function () {
        currentImage++;

        if (currentImage >= images.length) {
            currentImage = 0;
        }

        showImage();
    });

    // Previous Image
    document.getElementById("prevButton").addEventListener("click", function () {
        currentImage--;

        if (currentImage < 0) {
            currentImage = images.length - 1;
        }

        showImage();
    });

    // Carousel Indicator Dots
    let dots = document.querySelectorAll(".dot");

    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", function () {
            currentImage = i;
            showImage();
        });
    }
}

// Mobile Navigation Menu
let menuButton = document.getElementById("menuButton");
let mainNav = document.getElementById("mainNav");

menuButton.addEventListener("click", function () {
    if (mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    } else {
        mainNav.classList.add("open");
        menuButton.setAttribute("aria-expanded", "true");
    }
});

// Check If Merchandise Page Exists
if (document.getElementById("productList")) {

    // Merchandise Elements
    let productList = document.getElementById("productList");
    let products = document.querySelectorAll(".product-card");
    let filterButtons = document.querySelectorAll(".filter-button");
    let productSearch = document.getElementById("productSearch");
    let priceSort = document.getElementById("priceSort");
    let resetFilters = document.getElementById("resetFilters");
    let productResults = document.getElementById("productResults");

    // Current Category
    let selectedCategory = "all";

    // Filter and Search Products
    function filterProducts() {
        let searchText = productSearch.value.toLowerCase().trim();
        let visibleProducts = 0;

        for (let i = 0; i < products.length; i++) {

            let category = products[i].getAttribute("data-category");
            let productText = products[i].textContent.toLowerCase();

            if ((selectedCategory === "all" || category === selectedCategory)
                && productText.includes(searchText)) {

                products[i].style.display = "flex";
                visibleProducts++;

            } else {
                products[i].style.display = "none";
            }
        }

        // Display Search Results
        if (visibleProducts === 0) {
            productResults.textContent = "No products found";
        } else if (visibleProducts === 1) {
            productResults.textContent = "Showing 1 product";
        } else {
            productResults.textContent = "Showing " + visibleProducts + " products";
        }
    }

    // Category Filter Buttons
    for (let i = 0; i < filterButtons.length; i++) {

        filterButtons[i].addEventListener("click", function () {

            selectedCategory = filterButtons[i].getAttribute("data-category");

            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");
                filterButtons[j].setAttribute("aria-pressed", "false");
            }

            filterButtons[i].classList.add("active");
            filterButtons[i].setAttribute("aria-pressed", "true");

            filterProducts();
        });
    }

    // Merchandise Search
    productSearch.addEventListener("input", filterProducts);

    // Sort Products by Price
    function sortProducts() {

        let sortedProducts = Array.from(products);

        if (priceSort.value === "low") {

            sortedProducts.sort(function (a, b) {
                return Number(a.getAttribute("data-price"))
                    - Number(b.getAttribute("data-price"));
            });

        } else if (priceSort.value === "high") {

            sortedProducts.sort(function (a, b) {
                return Number(b.getAttribute("data-price"))
                    - Number(a.getAttribute("data-price"));
            });
        }

        for (let i = 0; i < sortedProducts.length; i++) {
            productList.appendChild(sortedProducts[i]);
        }
    }

    // Price Sorting Selection
    priceSort.addEventListener("change", sortProducts);

    // Reset Merchandise Filters
    resetFilters.addEventListener("click", function () {

        productSearch.value = "";
        priceSort.value = "default";
        selectedCategory = "all";

        for (let i = 0; i < filterButtons.length; i++) {

            filterButtons[i].classList.remove("active");
            filterButtons[i].setAttribute("aria-pressed", "false");

            if (filterButtons[i].getAttribute("data-category") === "all") {
                filterButtons[i].classList.add("active");
                filterButtons[i].setAttribute("aria-pressed", "true");
            }
        }

        sortProducts();
        filterProducts();
    });
}

// Check If Events Page Exists
if (document.getElementById("eventList")) {

    // Event Elements
    let events = document.querySelectorAll(".event-card");
    let eventButtons = document.querySelectorAll(".event-filter");
    let eventResults = document.getElementById("eventResults");

    // Event Filter Buttons
    for (let i = 0; i < eventButtons.length; i++) {

        eventButtons[i].addEventListener("click", function () {

            let selectedEvent = eventButtons[i].getAttribute("data-event");
            let visibleEvents = 0;

            // Update Active Filter Button
            for (let j = 0; j < eventButtons.length; j++) {
                eventButtons[j].classList.remove("active");
                eventButtons[j].setAttribute("aria-pressed", "false");
            }

            eventButtons[i].classList.add("active");
            eventButtons[i].setAttribute("aria-pressed", "true");

            // Filter Events
            for (let j = 0; j < events.length; j++) {

                let eventType = events[j].getAttribute("data-event");

                if (selectedEvent === "all" || eventType === selectedEvent) {
                    events[j].style.display = "block";
                    visibleEvents++;
                } else {
                    events[j].style.display = "none";
                }
            }

            // Display Event Results
            if (visibleEvents === 0) {
                eventResults.textContent = "No events found";
            } else if (visibleEvents === 1) {
                eventResults.textContent = "Showing 1 event";
            } else {
                eventResults.textContent = "Showing " + visibleEvents + " events";
            }
        });
    }
}

// Check If Contact Form Exists
if (document.getElementById("contactForm")) {

    // Contact Form Elements
    let contactForm = document.getElementById("contactForm");
    let fullName = document.getElementById("fullName");
    let email = document.getElementById("email");
    let enquiry = document.getElementById("enquiry");
    let formMessage = document.getElementById("formMessage");

    // Display Validation Errors
    function showError(field, errorId, message) {
        document.getElementById(errorId).textContent = message;
        field.classList.add("invalid");
        field.setAttribute("aria-invalid", "true");
    }

    // Clear Validation Errors
    function clearError(field, errorId) {
        document.getElementById(errorId).textContent = "";
        field.classList.remove("invalid");
        field.setAttribute("aria-invalid", "false");
    }

    // Contact Form Validation
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let valid = true;

        // Clear Previous Errors
        clearError(fullName, "nameError");
        clearError(email, "emailError");
        clearError(enquiry, "enquiryError");

        formMessage.textContent = "";

        // Validate Name
        if (fullName.value.trim() === "") {
            showError(fullName, "nameError", "Please enter your full name.");
            valid = false;
        }

        // Validate Email Address
        if (email.value.trim() === "") {
            showError(email, "emailError", "Please enter your email address.");
            valid = false;
        } else if (!email.validity.valid) {
            showError(email, "emailError", "Please enter a valid email address.");
            valid = false;
        }

        // Validate Enquiry
        if (enquiry.value.trim() === "") {
            showError(enquiry, "enquiryError", "Please enter your enquiry.");
            valid = false;
        }

        // Display Form Feedback
        if (valid) {

            // Create Enquiry Text
            let enquiryText = "Millfield Biker Club\n";
            enquiryText += "Website Enquiry\n\n";
            enquiryText += "Name: " + fullName.value.trim() + "\n";
            enquiryText += "Email: " + email.value.trim() + "\n\n";
            enquiryText += "Enquiry:\n" + enquiry.value.trim();

            // Create Text File
            let enquiryFile = new Blob([enquiryText], {
                type: "text/plain"
            });

            // Download Enquiry File
            let downloadLink = document.createElement("a");
            let fileURL = URL.createObjectURL(enquiryFile);

            downloadLink.href = fileURL;
            downloadLink.download = "enquiry.txt";
            downloadLink.click();

            URL.revokeObjectURL(fileURL);

            // Display Confirmation Message
            formMessage.textContent = "Enquiry saved successfully.";
            formMessage.style.color = "#A8E6A3";

            // Clear Form After Submission
            contactForm.reset();

        } else {
            formMessage.textContent = "Please correct the highlighted fields.";
            formMessage.style.color = "#FFB4B4";

            // Focus On First Invalid Field
            document.querySelector(".invalid").focus();
        }
    });
}