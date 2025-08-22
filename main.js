// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // Handle resume preview (if applicable)
  const previewBtn = document.getElementById("previewBtn");
  const previewFrame = document.getElementById("previewFrame");
  const closePreview = document.getElementById("closePreview");

  if (previewBtn && previewFrame && closePreview) {
    previewBtn.addEventListener("click", () => {
      previewFrame.style.opacity = "1";
      previewFrame.style.zIndex = "999";
      closePreview.style.opacity = "1";
      closePreview.style.zIndex = "1000";
    });

    closePreview.addEventListener("click", () => {
      previewFrame.style.opacity = "0";
      previewFrame.style.zIndex = "-1";
      closePreview.style.opacity = "0";
      closePreview.style.zIndex = "-1";
    });
  }

  // Smooth scroll to sections (optional enhancement)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Highlight current nav item on scroll (optional)
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".navbar .nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

  // Optional: Collapse navbar on mobile after click
  const navItems = document.querySelectorAll('.navbar-collapse .nav-link');
  navItems.forEach(item =>
    item.addEventListener('click', () => {
      const navbar = document.querySelector('.navbar-collapse');
      if (navbar.classList.contains('show')) {
        new bootstrap.Collapse(navbar).toggle();
      }
    })
  );
});
