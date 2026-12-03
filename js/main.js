// On-Site Engineering - Main JavaScript

 
    document.addEventListener("DOMContentLoaded", function () {
      const slides = document.querySelectorAll(".service-slide");
      const dotsContainer = document.querySelector(".slider-dots");
      const prev = document.querySelector(".slide-arrow.left");
      const next = document.querySelector(".slide-arrow.right");

      if (!slides.length || !dotsContainer || !prev || !next) return;

      let current = 0;

      function showSlide(index) {
        slides.forEach((slide, i) => {
          slide.classList.toggle("active", i === index);
        });

        Array.from(dotsContainer.children).forEach((dot, i) => {
          dot.classList.toggle("active", i === index);
          dot.setAttribute("aria-current", i === index ? "true" : "false");
        });

        current = index;
      }

      // Build dots
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "dot";
        dot.setAttribute("aria-label", `Go to service ${i + 1}`);
        dot.addEventListener("click", () => showSlide(i));
        dotsContainer.appendChild(dot);
      });

      prev.addEventListener("click", () => {
        showSlide((current - 1 + slides.length) % slides.length);
      });

      next.addEventListener("click", () => {
        showSlide((current + 1) % slides.length);
      });

      // Optional: keyboard support
      document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") prev.click();
        if (e.key === "ArrowRight") next.click();
      });

      showSlide(0);
    });
 

 
  document.addEventListener("DOMContentLoaded", () => {
    const dropdown = document.querySelector(".dropdown");
    const toggle = document.querySelector(".dropdown-toggle");
    const menu = document.querySelector(".dropdown-menu");

    if (!dropdown || !toggle || !menu) return;

    // Toggle open/close on click
    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = dropdown.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        dropdown.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    // Close after clicking a menu link (and allow scroll)
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        dropdown.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  });

// Contact Form Submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");
  const success = document.getElementById("form-success");
  const error = document.getElementById("form-error");
  const submit = document.querySelector(".contact-submit");

  if (!form || !success || !error || !submit) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    submit.disabled = true;
    submit.textContent = "Sending...";
    error.hidden = true;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          "Accept": "application/json"
        }
      });

      if (response.ok) {
        form.reset();
        form.hidden = true;
        success.hidden = false;

        success.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      } else {
        error.hidden = false;
      }

    } catch (err) {
      error.hidden = false;

    } finally {
      submit.disabled = false;
      submit.textContent = "Submit";
    }
  });

  const homeButton = success.querySelector(".form-home-btn");

  if (homeButton) {
    homeButton.addEventListener("click", () => {
      success.hidden = true;
      form.hidden = false;
    });
  }
});
