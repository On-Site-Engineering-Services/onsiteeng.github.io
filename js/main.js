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

// =========================
// Interactive Project Support Selector
// =========================

document.addEventListener("DOMContentLoaded", () => {

  const panel = document.getElementById("project-support");

  if (!panel) return;

  const stageButtons =
    panel.querySelectorAll(".lifecycle-step");

  const optionsContainer =
    document.getElementById("requirement-options");

  const description =
    document.getElementById("requirement-description");

  const enquiryButton =
    document.getElementById("requirements-submit");

  if (
    !stageButtons.length ||
    !optionsContainer ||
    !description ||
    !enquiryButton
  ) return;


  // Project stages and available support services

  const projectStages = {

    planning: {

      label: "Planning",

      services: [

        {
          name: "Construction Readiness",
          description:
            "Technical reviews and preparation before construction begins."
        },

        {
          name: "QA Planning",
          description:
            "Develop inspection plans, quality processes and supporting documentation."
        },

        {
          name: "Technical Coordination",
          description:
            "Coordinate technical requirements and construction interfaces."
        }

      ]

    },

    construction: {

      label: "Construction",

      services: [

        {
          name: "Site Engineering & Supervision",
          description:
            "Hands-on engineering and supervision integrated into your existing project team."
        },

        {
          name: "Quality & Compliance",
          description:
            "Inspections, ITPs, quality documentation and compliance tracking."
        },

        {
          name: "Building Services Coordination",
          description:
            "Multidisciplinary building services coordination and practical technical support."
        },

        {
          name: "Additional Site Resources",
          description:
            "Flexible engineering resources during staff absences or periods of increased workload."
        }

      ]

    },

    commissioning: {

      label: "Commissioning",

      services: [

        {
          name: "Commissioning Coordination",
          description:
            "Coordinate commissioning activities and track outstanding requirements."
        },

        {
          name: "Testing & Witnessing",
          description:
            "Support testing, witnessing and verification activities across construction disciplines."
        },

        {
          name: "Services Integration",
          description:
            "Coordinate interfaces between mechanical, electrical and other building services."
        }

      ]

    },

    handover: {

      label: "Handover",

      services: [

        {
          name: "Defect Management",
          description:
            "Coordinate outstanding defects, remedial works and close-out activities."
        },

        {
          name: "Compliance & Documentation",
          description:
            "Support O&M manuals, as-built documentation and compliance deliverables."
        },

        {
          name: "Project Close-out",
          description:
            "Progress outstanding project requirements towards completion and handover."
        }

      ]

    }

  };


  // Default selection

  let currentStage = "construction";
  let currentRequirement = 0;


  // Update selected requirement

  function selectRequirement(index) {

    const services =
      projectStages[currentStage].services;

    if (!services[index]) return;

    currentRequirement = index;

    const requirementButtons =
      optionsContainer.querySelectorAll(
        ".requirement-option"
      );

    requirementButtons.forEach((button, i) => {

      const isActive = i === index;

      button.classList.toggle(
        "active",
        isActive
      );

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });

    description.textContent =
      services[index].description;

  }


  // Display services for selected project stage

  function selectStage(stage) {

    if (!projectStages[stage]) return;

    currentStage = stage;
    currentRequirement = 0;

    stageButtons.forEach((button) => {

      const isActive =
        button.dataset.stage === stage;

      button.classList.toggle(
        "active",
        isActive
      );

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });

    optionsContainer.replaceChildren();

    projectStages[stage].services.forEach(
      (service, index) => {

        const button =
          document.createElement("button");

        button.type = "button";

        button.className =
          "requirement-option";

        button.textContent =
          service.name;

        button.setAttribute(
          "aria-pressed",
          "false"
        );

        button.addEventListener("click", () => {

          selectRequirement(index);

        });

        optionsContainer.appendChild(button);

      }
    );

    selectRequirement(0);

  }


  // Project stage buttons

  stageButtons.forEach((button) => {

    button.addEventListener("click", () => {

      selectStage(button.dataset.stage);

    });

  });


  // Populate the contact form

  enquiryButton.addEventListener("click", () => {

    const form =
      document.querySelector(".contact-form");

    const success =
      document.getElementById("form-success");

    if (!form) return;

    // Restore form if a previous enquiry was submitted

    form.hidden = false;

    if (success) {
      success.hidden = true;
    }

    const messageField =
      form.querySelector("textarea");

    if (!messageField) return;

    const selectedStage =
      projectStages[currentStage];

    const selectedService =
      selectedStage.services[currentRequirement];

    const enquiryText =
      "Project stage: " + selectedStage.label +
      "\nSupport required: " + selectedService.name;

    // Preserve any message already entered by the visitor

    const existingMessage =
      messageField.value
        .replace(
          /^Project stage: [^\n]*\nSupport required: [^\n]*(?:\n\n)?/,
          ""
        )
        .trim();

    messageField.value =
      enquiryText +
      "\n\n" +
      existingMessage;

  });


  // Initialise the project selector

  selectStage("construction");

});

// =========================
// About Us - Engagement Models
// =========================

document.addEventListener("DOMContentLoaded", () => {

  const section =
    document.getElementById("engagement-models");

  if (!section) return;

  const cards =
    section.querySelectorAll(".engagement-card");

  const details =
    document.getElementById("engagement-details");

  const title =
    document.getElementById("engagement-title");

  const description =
    document.getElementById("engagement-description");

  const examples =
    document.getElementById("engagement-examples");

  const contactButton =
    document.getElementById("engagement-contact");

  if (
    !cards.length ||
    !details ||
    !title ||
    !description ||
    !examples ||
    !contactButton
  ) return;


  // Available engagement models

  const engagementModels = {

    "short-term": {

      title: "Short-Term Support",

      description:
        "Temporary engineering and site support during " +
        "staff absences, peak workloads or critical " +
        "construction activities.",

      examples: [
        "Staff leave coverage",
        "Peak workload support",
        "Temporary site supervision"
      ]

    },

    "work-package": {

      title: "Work Package Support",

      description:
        "Take ownership of an agreed package of " +
        "construction support responsibilities, with " +
        "clearly defined scope and deliverables.",

      examples: [
        "QA and inspection packages",
        "Commissioning coordination",
        "Handover documentation"
      ]

    },

    "ongoing": {

      title: "Ongoing Project Support",

      description:
        "Provide consistent engineering and construction " +
        "support over an agreed period, integrating into " +
        "your existing project delivery team.",

      examples: [
        "Site engineering support",
        "Quality management",
        "Building services coordination"
      ]

    }

  };


  // Default engagement model

  let selectedModel = "short-term";


  // Update selected engagement model

  function selectEngagement(model) {

    if (!engagementModels[model]) return;

    selectedModel = model;

    const data = engagementModels[model];


    // Update active cards

    cards.forEach((card) => {

      const isActive =
        card.dataset.engagement === model;

      card.classList.toggle(
        "active",
        isActive
      );

      card.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });


    // Update engagement details

    title.textContent = data.title;

    description.textContent = data.description;

    examples.replaceChildren();

    data.examples.forEach((example) => {

      const item = document.createElement("li");

      item.textContent = example;

      examples.appendChild(item);

    });


    // Restart transition animation

    details.classList.remove("is-updating");

    void details.offsetWidth;

    details.classList.add("is-updating");

  }


  // Engagement card click events

  cards.forEach((card) => {

    card.addEventListener("click", () => {

      selectEngagement(
        card.dataset.engagement
      );

    });

  });


  // Populate contact form

  contactButton.addEventListener("click", () => {

    const form =
      document.querySelector(".contact-form");

    const success =
      document.getElementById("form-success");

    if (!form) return;

    form.hidden = false;

    if (success) {
      success.hidden = true;
    }

    const messageField =
      form.querySelector("textarea");

    if (!messageField) return;

    const data =
      engagementModels[selectedModel];

    const existingMessage =
      messageField.value
        .replace(/^Engagement model: [^\n]*(?:\n|$)/gm, "")
        .trim();

    messageField.value =
      "Engagement model: " +
      data.title +
      "\n\n" +
      existingMessage;

  });


  // Initialise engagement section

  selectEngagement("short-term");

});
