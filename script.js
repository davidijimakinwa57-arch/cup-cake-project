document.addEventListener("DOMContentLoaded", () => {

    // 1. SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");

            if (targetId && targetId.length > 1) {
                const target = document.querySelector(targetId);

                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });


    // 2. SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(
        ".about, .section-title, .cake-card, .discount, .chef-card, .combo, .testimonial-card"
    );

    revealElements.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(35px)";
        element.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });


    // 3. NEWSLETTER VALIDATION
    const newsletter = document.querySelector(".newsletter");

    if (newsletter) {
        const emailInput = newsletter.querySelector("input");
        const submitButton = newsletter.querySelector("button");

        submitButton.addEventListener("click", () => {
            const email = emailInput.value.trim();

            if (!email) {
                alert("Please enter your email address.");
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            alert("Thank you for your interest in CakeZone!");

            emailInput.value = "";
        });
    }


    // 4. BACK TO TOP BUTTON
    const backToTop = document.createElement("button");

    backToTop.innerHTML = "↑";
    backToTop.setAttribute("aria-label", "Back to top");

    Object.assign(backToTop.style, {
        position: "fixed",
        bottom: "25px",
        right: "25px",
        width: "45px",
        height: "45px",
        border: "none",
        borderRadius: "50%",
        background: "rgb(5, 32, 234)",
        color: "white",
        fontSize: "25px",
        cursor: "pointer",
        display: "none",
        zIndex: "999",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
    });

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", () => {
        backToTop.style.display =
            window.scrollY > 400 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});