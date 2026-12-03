/* Central business configuration. Update before the site goes live. */
const SITE_CONFIG = {
  whatsappNumber: "919000666526",
  formspreeEndpoint: "ADD_YOUR_FORMSPREE_ENDPOINT"
};

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll(".wa-link").forEach(link => {
    const message = link.dataset.message || "Hello American Fitness! I'm interested in learning more about your gym, training programs and membership options.";
    link.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

  const topButton = document.querySelector(".back-top");
  const updateTopButton = () => {
    if (topButton) topButton.classList.toggle("visible", window.scrollY > 450);
  };
  window.addEventListener("scroll", updateTopButton, {passive:true});
  updateTopButton();
  if (topButton) topButton.addEventListener("click", () => window.scrollTo({
    top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  }));

  // Reveal sections only when they enter the viewport. Graceful fallback for older browsers.
  const revealTargets = document.querySelectorAll(
    "main > section, .program-row, .program-card, .price-card, .form-card, .gallery-grid img"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.08, rootMargin:"0px 0px -35px 0px"});
    revealTargets.forEach(el => {
      el.classList.add("js-reveal");
      observer.observe(el);
    });
  } else {
    revealTargets.forEach(el => el.classList.add("revealed"));
  }

  // Functional enquiry forms. No success claim is shown unless a real endpoint responds OK.
  document.querySelectorAll(".js-enquiry-form").forEach(form => {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      const button = form.querySelector('button[type="submit"]');
      if (!form.reportValidity() || button.disabled) return;

      const data = Object.fromEntries(new FormData(form).entries());
      const details = Object.entries(data)
        .filter(([, value]) => String(value).trim())
        .map(([key, value]) => `${key.replaceAll("_", " ")}: ${value}`)
        .join("\n");
      const message = `Hello American Fitness! I would like to make an enquiry.\n\n${form.dataset.formName || "Enquiry"}\n${details}`;

      if (SITE_CONFIG.formspreeEndpoint && SITE_CONFIG.formspreeEndpoint !== "ADD_YOUR_FORMSPREE_ENDPOINT") {
        button.disabled = true;
        const originalText = button.textContent;
        button.textContent = "SENDING...";
        status.textContent = "Submitting your enquiry...";
        try {
          const response = await fetch(SITE_CONFIG.formspreeEndpoint, {
            method: "POST",
            headers: {"Accept":"application/json", "Content-Type":"application/json"},
            body: JSON.stringify(data)
          });
          if (!response.ok) throw new Error("The form service returned an error.");
          status.textContent = "Your enquiry was submitted successfully.";
          form.reset();
        } catch (error) {
          status.textContent = "Submission failed. Opening WhatsApp with your enquiry details.";
          window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
        } finally {
          button.disabled = false;
          button.textContent = originalText;
        }
      } else {
        status.textContent = "Form backend is not configured. WhatsApp will open with your details; press Send there to submit.";
        window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      }
    });
  });
});