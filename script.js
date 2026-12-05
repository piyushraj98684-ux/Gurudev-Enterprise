
// Explore Products Button
let exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", function() {
        window.location.href = "product.html";
    });
}

// Get in Touch Button
let contactBtn = document.getElementById("contactBtn");

if (contactBtn) {
    contactBtn.addEventListener("click", function() {
        window.location.href = "contact.html";
    });
}

// Contact Form Validation
let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let subject = document.getElementById("subject").value;
        let message = document.getElementById("message").value;

        if (name == "" || email == "" || subject == "" || message == "") {
            alert("Please fill all the fields.");
        } else {
            alert("Your enquiry has been submitted successfully!");
        }
    });
}
// Back to Top Button

let topBtn = document.getElementById("topBtn");

if (topBtn) {
    topBtn.style.display = "none";

    window.addEventListener("scroll", function() {
        if (window.scrollY > 200) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
// Product Image Popup
let productImages = document.querySelectorAll(".product-img");

if (productImages.length > 0) {
    let popup = document.createElement("div");
    popup.className = "image-popup";

    let popupImage = document.createElement("img");
    popup.appendChild(popupImage);

    document.body.appendChild(popup);

    productImages.forEach(function(image) {
        image.addEventListener("click", function() {
            popupImage.src = image.src;
            popup.style.display = "flex";
        });
    });

    popup.addEventListener("click", function() {
        popup.style.display = "none";
    });
}
// Product Search
let productSearch = document.getElementById("productSearch");

if (productSearch) {
    productSearch.addEventListener("input", function() {
        let searchValue = productSearch.value.toLowerCase();
        let products = document.querySelectorAll(".product-list > li");
        let visibleCount = 0;

        products.forEach(function(product) {
            let productName = product.textContent.toLowerCase();

            if (productName.includes(searchValue)) {
                product.style.display = "";
                visibleCount++;
            } else {
                product.style.display = "none";
            }
        });

        let productLists = document.querySelectorAll(".product-list");

        productLists.forEach(function(list) {
            let visibleProducts = Array.from(list.children).filter(
                item => item.style.display !== "none"
            );

            let showCategory = visibleProducts.length > 0;
            list.style.display = showCategory ? "" : "none";

            let previous = list.previousElementSibling;

            while (previous && previous.tagName !== "H2" &&
                   previous.tagName !== "H3") {
                if (previous.tagName === "P") {
                    previous.style.display = showCategory ? "" : "none";
                }
                previous = previous.previousElementSibling;
            }

            if (previous && previous.tagName === "H3") {
                previous.style.display = showCategory ? "" : "none";
            }
        });

        let noProducts = document.getElementById("noProducts");

        if (noProducts) {
            noProducts.style.display =
                visibleCount === 0 ? "block" : "none";
        }
    });
}