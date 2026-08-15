document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const closeNav = () => {
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) closeNav();
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  });

  const form = document.getElementById("demoForm");
  const success = document.getElementById("formSuccess");
  const error = document.getElementById("formError");
  const submit = document.getElementById("formSubmit");

  const setInvalid = (input, invalid) => {
    input.classList.toggle("is-invalid", invalid);
    input.setAttribute("aria-invalid", String(invalid));
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    success.hidden = true;
    error.hidden = true;

    const fields = ["f-nom", "f-etab", "f-email", "f-tel"].map((id) => document.getElementById(id));
    let valid = true;
    fields.forEach((field) => {
      const ok = field.checkValidity();
      setInvalid(field, !ok);
      if (!ok) valid = false;
    });
    if (!valid) {
      fields.find((field) => !field.checkValidity())?.focus();
      return;
    }

    submit.disabled = true;
    submit.textContent = "Envoi…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("send-failed");
      form.classList.add("is-done");
      success.hidden = false;
      success.focus();
    } catch {
      error.hidden = false;
      submit.disabled = false;
      submit.textContent = "Planifier ma démo";
    }
  });

  form.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", () => setInvalid(input, false));
  });
});
