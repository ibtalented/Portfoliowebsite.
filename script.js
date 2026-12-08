const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu = document.getElementById("mobileMenu");
const toggleBtn = document.getElementById("toggleBtn");

if (hamburgerBtn && mobileMenu) {
  // Open or close the mobile menu when the hamburger is clicked.
  hamburgerBtn.addEventListener("click", function () {
    hamburgerBtn.classList.toggle("active");
    mobileMenu.classList.toggle("open");

    const menuIsOpen = mobileMenu.classList.contains("open");
    hamburgerBtn.setAttribute("aria-expanded", menuIsOpen);
    hamburgerBtn.setAttribute("aria-label", menuIsOpen ? "Close menu" : "Open menu");
  });

  // Close the mobile menu after one of its links is clicked.
  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      hamburgerBtn.classList.remove("active");
      mobileMenu.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
      hamburgerBtn.setAttribute("aria-label", "Open menu");
    });
  });

  // Close the mobile menu if the screen becomes desktop-sized.
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) {
      hamburgerBtn.classList.remove("active");
      mobileMenu.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
      hamburgerBtn.setAttribute("aria-label", "Open menu");
    }
  });
}

// Change the toggle button's label when it is clicked.
if (toggleBtn) {
  toggleBtn.addEventListener("click", function () {
    toggleBtn.classList.toggle("active");

    if (toggleBtn.classList.contains("active")) {
      toggleBtn.textContent = "☀️ Light";
    } else {
      toggleBtn.textContent = "🌙 Dark";
    }
  });
}

// Open and close the floating quick-links button.
const fabContainer = document.getElementById("fabContainer");
const fabMain = document.getElementById("fabMain");

if (fabContainer && fabMain) {
  function closeFab() {
    fabContainer.classList.remove("open");
    fabMain.classList.remove("open");
    fabMain.setAttribute("aria-expanded", "false");
  }

  fabMain.addEventListener("click", function (event) {
    // Keep this click from reaching the page's outside-click listener below.
    event.stopPropagation();

    const fabIsOpen = fabContainer.classList.toggle("open");
    fabMain.classList.toggle("open", fabIsOpen);
    fabMain.setAttribute("aria-expanded", fabIsOpen);
  });

  // Close the quick links when the user clicks anywhere outside them.
  document.addEventListener("click", function (event) {
    if (!fabContainer.contains(event.target)) {
      closeFab();
    }
  });

  // Escape also closes the quick links.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeFab();
    }
  });
}

// Filter the portfolio cards by the selected project type.
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioCards = document.querySelectorAll(".portfolio-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (item) {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    const selectedType = button.getAttribute("data-filter");

    portfolioCards.forEach(function (card) {
      const cardType = card.getAttribute("data-category");
      card.style.display =
        selectedType === "all" || selectedType === cardType ? "" : "none";
    });
  });
});

