
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after selecting a section
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Smooth reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(
  ".skill-card, .project-card, .about-card, .education-card, .document-card"
).forEach(element => {
  element.classList.add("reveal");
  observer.observe(element);
});

// Current year in footer
const footer = document.querySelector("footer p");
if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} John Rey Elicana. All Rights Reserved.`;
}
