(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const nav = document.querySelector(".nav-links");
  const navToggle = document.querySelector(".nav-toggle");
  const backToTop = document.querySelector(".back-to-top");

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  updateThemeIcon();

  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", root.dataset.theme);
    updateThemeIcon();
  });

  function updateThemeIcon() {
    const icon = themeToggle.querySelector("i");
    const light = root.dataset.theme === "light";
    icon.className = light ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  }

  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", () => {
    document.querySelector("#siteNav").classList.toggle("scrolled", window.scrollY > 30);
    backToTop.classList.toggle("visible", window.scrollY > 700);
  }, { passive: true });

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-40% 0px -55%", threshold: 0 });
  sections.forEach(section => sectionObserver.observe(section));

  const form = document.querySelector("#contactForm");
  form.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    const fields = [
      { input: form.elements.name, check: value => value.trim().length > 0, message: "Please enter your name." },
      { input: form.elements.email, check: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), message: "Please enter a valid email address." },
      { input: form.elements.subject, check: value => value.trim().length > 0, message: "Please enter a subject." },
      { input: form.elements.message, check: value => value.trim().length > 0, message: "Please enter a message." }
    ];
    fields.forEach(({ input, check, message }) => {
      const field = input.closest(".form-field");
      const error = field.querySelector(".error-message");
      const passed = check(input.value);
      field.classList.toggle("invalid", !passed);
      input.setAttribute("aria-invalid", String(!passed));
      error.textContent = passed ? "" : message;
      if (!passed) valid = false;
    });
    if (!valid) return;

    const subject = encodeURIComponent(form.elements.subject.value.trim());
    const body = encodeURIComponent(`From: ${form.elements.name.value.trim()}\nEmail: ${form.elements.email.value.trim()}\n\n${form.elements.message.value.trim()}`);
    document.querySelector("#formStatus").textContent = "Opening your email application…";
    window.location.href = `mailto:gsonargagan@gmail.com?subject=${subject}&body=${body}`;
  });

  document.querySelector("#year").textContent = new Date().getFullYear();
})();
