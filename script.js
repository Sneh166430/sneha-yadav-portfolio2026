
/* =====================================
   SNEHA YADAV — PORTFOLIO INTERACTIONS
===================================== */

// Automatic copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Smooth reveal animation
const revealElements = document.querySelectorAll(
  ".section-heading, .project-card, .tech-card, .design-item, .product-card, .knowledge-grid div, .timeline-item, .writing-grid a, .about-intro, .about-facts, .philosophy"
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver(
  (entries, observerInstance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observerInstance.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach((element) => {
  observer.observe(element);
});

// Active navigation link
const navigationLinks = document.querySelectorAll(".navbar nav a");

const pageSections = document.querySelectorAll(
  "main section[id]"
);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navigationLinks.forEach((link) => {
          link.classList.remove("active");

          if (
            link.getAttribute("href") ===
            "#" + entry.target.id
          ) {
            link.classList.add("active");
          }
        });
      }
    });
  },
  {
    rootMargin: "-25% 0px -65% 0px"
  }
);

pageSections.forEach((section) => {
  sectionObserver.observe(section);
});

// Back to top when logo is clicked
const logoLinks = document.querySelectorAll(".logo");

logoLinks.forEach((logo) => {
  logo.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

console.log("Sneha Yadav Portfolio loaded successfully.");
