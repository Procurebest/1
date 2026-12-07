/* ProcureBest: hero headline word reveal and scroll reveal. No libraries. */
(function () {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  // Motion is only switched on when the visitor has not asked for less motion.
  // Without this class every reveal style stays off, so content is always visible.
  if (!reduce) root.classList.add("js-anim");

  // ------------------------------------------------------------ hero headline: words rise in one by one
  const h1 = document.querySelector(".hero h1");
  if (h1 && !reduce) {
    const text = h1.textContent.trim();
    const words = text.split(/\s+/);
    h1.setAttribute("aria-label", text);
    h1.textContent = "";
    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.className = "wd";
      span.style.setProperty("--i", String(i));
      span.setAttribute("aria-hidden", "true");
      span.textContent = word;
      h1.appendChild(span);
      if (i < words.length - 1) h1.appendChild(document.createTextNode(" "));
    });
  }

  // ------------------------------------------------------------ scroll reveal: fade up once when the block comes into view
  if (!reduce) {
    const targets = Array.from(document.querySelectorAll(
      ".hero .eyebrow, .hero .lead, .cta-career-wrap, .section > .wrap > *"
    )).filter((el) => el.getClientRects().length > 0);
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      targets.forEach((el) => {
        el.classList.add("reveal");
        io.observe(el);
      });
    } else {
      targets.forEach((el) => el.classList.add("reveal-in"));
    }
  }

})();
