/**
 * One reveal, scoped to the .js class set in BaseLayout. Content is visible
 * with scripting off and at its end state under prefers-reduced-motion.
 * No scrubbing, no parallax, no scroll hijack: the theme keeps still.
 */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reduce.matches) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    }),
    { rootMargin: "0px 0px -10% 0px" },
  );
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    el.style.setProperty("--i", "0");
    observer.observe(el);
  });
}

/* In-page anchors: native smooth scrolling, no library. */
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");
    const target = hash && hash.length > 1 ? document.querySelector(hash) : null;
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", hash);
  });
});
