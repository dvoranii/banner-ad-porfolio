// Make the entire banner preview area clickable
document.querySelectorAll(".banner-preview").forEach((preview) => {
  preview.addEventListener("click", function () {
    const link = this.closest(".banner-card").querySelector(".view-btn");
    if (link) {
      window.open(link.href, "_blank");
    }
  });
});

// Add keyboard navigation support
document.addEventListener("keydown", function (event) {
  if (
    event.key === "Enter" &&
    document.activeElement.classList.contains("banner-preview")
  ) {
    const link = document.activeElement
      .closest(".banner-card")
      .querySelector(".view-btn");
    if (link) {
      window.open(link.href, "_blank");
    }
  }
});

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add loading animation for better UX
document.addEventListener("DOMContentLoaded", function () {
  // Add fade-in animation for banner cards
  const bannerCards = document.querySelectorAll(".banner-card");
  bannerCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 200);
  });
});
