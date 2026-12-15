
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "✕" : "☰";
    });
  }

  const themeButton = document.querySelector(".theme-toggle");

  if (themeButton) {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
      document.body.classList.add("light-theme");
    }

    themeButton.addEventListener("click", () => {
      document.body.classList.toggle("light-theme");

      const currentTheme = document.body.classList.contains("light-theme")
        ? "light"
        : "dark";

      localStorage.setItem("portfolio-theme", currentTheme);
    });
  }

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

     const recipient = "your.email@example.com";
      const subject = encodeURIComponent("Portfolio contact from " + name);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\n" + message
      );

      window.location.href =
        `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
});


  const themeButton = document.querySelector(".theme-toggle");
  if (themeButton) {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") document.body.classList.add("light");
    themeButton.addEventListener("click", () => {
      document.body.classList.toggle("light");
      localStorage.setItem("portfolio-theme", document.body.classList.contains("light") ? "light" : "dark");
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      // Replace this address with your own email address.
      const recipient = "your.email@example.com";
      const subject = encodeURIComponent("Portfolio contact from " + name);
      const body = encodeURIComponent("Name: " + name + "\\nEmail: " + email + "\\n\\n" + message);
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
});
