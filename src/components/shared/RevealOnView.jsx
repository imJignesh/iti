import { useEffect } from "react";

// Starts the section fade-in as soon as an element enters the screen, instead of
// waiting for the smooth-scroll script. Works on elements inside `scope`.
// A data attribute is used so that scroll scripts cannot remove it again.
export default function RevealOnView({ scope }) {
  useEffect(() => {
    const root = document.querySelector(scope);
    if (!root || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-seen", "");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px 100px 0px" }
    );

    const watch = () =>
      root.querySelectorAll(".fade-in-section:not([data-seen])").forEach((el) => io.observe(el));

    watch();
    // some sections are loaded later
    const mo = new MutationObserver(watch);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [scope]);

  return null;
}
