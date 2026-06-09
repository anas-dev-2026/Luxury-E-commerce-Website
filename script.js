document.addEventListener("DOMContentLoaded", () => {
    // ---- MOBILE NAV TOGGLE LOGIC ----
    const menuBtn = document.getElementById("menu-btn");
    const closeBtn = document.getElementById("close-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    // Open Drawer
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", () => {
            mobileMenu.classList.remove("-translate-x-full");
        });
    }

    // Close Drawer Function
    const closeMenu = () => {
        if (mobileMenu) mobileMenu.classList.add("-translate-x-full");
    };

    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    
    // Auto-close drawer on link click (Smooth experience)
    mobileLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });


    // ---- MINIMALIST E-COMMERCE LOGIC ----
    let cartCountValue = 0;
    const cartCountEl = document.getElementById("cart-count");
    const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

    addToCartButtons.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            cartCountValue += 1;
            if (cartCountEl) {
                cartCountEl.textContent = cartCountValue;
                
                // Pure Apple-style subtle scale feedback animation on badge
                cartCountEl.classList.add("scale-125", "bg-white");
                setTimeout(() => {
                    cartCountEl.classList.remove("scale-125", "bg-white");
                }, 200);
            }
        });
    });


    // ---- NEWSLETTER VALIDATION FEEDBACK ----
    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector("input[type='email']");
            if(emailInput && emailInput.value) {
                alert(`Welcome to the Elite Circle. Exclusive code sent to ${emailInput.value}`);
                newsletterForm.reset();
            }
        });
    }
});