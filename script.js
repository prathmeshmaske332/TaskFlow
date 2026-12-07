// TASKFLOW MOBILE NAVIGATION

const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".mobile-menu-toggle");

if (navbar && menuToggle) {

  // Open and close menu
  menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("menu-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  // Close menu after clicking a navigation link
  const navLinks = document.querySelectorAll(
    ".nav-links a, .nav-actions a"
  );

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navbar.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // Close menu with Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navbar.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });

  // Close menu when returning to desktop size
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      navbar.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });

}
// TASKFLOW LOGIN AND SIGNUP

const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");
const authForm = document.getElementById("authForm");
const authSwitch = document.getElementById("authSwitch");
const authSwitchText = document.getElementById("authSwitchText");
const authClose = document.querySelector(".auth-close");

let authMode = "login";

// Open login or signup popup
document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();

    authMode = button.dataset.action;
    updateAuthModal();

    authModal.classList.add("active");
    authModal.setAttribute("aria-hidden", "false");
  });
});

// Update popup content
function updateAuthModal() {
  if (authMode === "login") {
    authTitle.textContent = "Welcome Back!";
    authDescription.textContent = "Enter your details to continue.";
    authSwitchText.textContent = "New to TaskFlow?";
    authSwitch.textContent = "Create an account";
    authForm.querySelector("button[type='submit']").textContent = "Log In";
  } else {
    authTitle.textContent = "Create Your Account";
    authDescription.textContent = "Get started with TaskFlow today.";
    authSwitchText.textContent = "Already have an account?";
    authSwitch.textContent = "Log in";
    authForm.querySelector("button[type='submit']").textContent = "Sign Up";
  }
}

// Switch between login and signup
authSwitch.addEventListener("click", () => {
  authMode = authMode === "login" ? "signup" : "login";
  updateAuthModal();
});

// Close popup
function closeAuthModal() {
  authModal.classList.remove("active");
  authModal.setAttribute("aria-hidden", "true");
  authForm.reset();
}

authClose.addEventListener("click", closeAuthModal);

// Close by clicking outside popup
authModal.addEventListener("click", event => {
  if (event.target === authModal) {
    closeAuthModal();
  }
});

// Close with Escape key
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && authModal.classList.contains("active")) {
    closeAuthModal();
  }
});

// Demo form submission
authForm.addEventListener("submit", event => {
  event.preventDefault();

  authDescription.textContent =
    "This is a demo interface. Real account authentication is not connected yet.";

  authForm.reset();
});
// TASKFLOW CONTACT FORM

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

if (contactForm && contactStatus) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

if (!name || !email || !message) {      contactStatus.textContent = "Please fill in all fields.";
      return;
    }

    contactStatus.textContent =
     "Thank you, " + name + "! Your demo message has been received.";

    contactForm.reset();
  });
}