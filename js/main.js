// Add the shop's real inbox here to enable enquiry emails from the contact form.
const shopEmail = "";

const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.querySelector(".sr-only").textContent = isExpanded ? "Open navigation" : "Close navigation";
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.querySelector(".sr-only").textContent = "Open navigation";
    primaryNav.classList.remove("is-open");
  });
});

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((filterButton) => {
      const isSelected = filterButton === button;
      filterButton.classList.toggle("is-active", isSelected);
      filterButton.setAttribute("aria-pressed", String(isSelected));
    });
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("is-hidden", selectedFilter !== "all" && card.dataset.category !== selectedFilter);
    });
  });
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const name = String(formData.get("name")).trim();
  const message = String(formData.get("message")).trim();
  const status = document.querySelector("#form-message");

  if (!shopEmail) {
    status.textContent = "Thanks! The shop needs to add its email in js/main.js before enquiries can be sent.";
    return;
  }

  const subject = encodeURIComponent(`Website enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\n\n${message}`);
  window.location.href = `mailto:${shopEmail}?subject=${subject}&body=${body}`;
  status.textContent = "Your email app should open with your enquiry ready to send.";
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
