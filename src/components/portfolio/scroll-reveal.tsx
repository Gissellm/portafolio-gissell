"use client";
import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;
    const page = document.querySelector("main");
    if (!page) return;
    const hero = page.querySelector<HTMLElement>("#inicio");
    const orbit = hero?.querySelector<HTMLElement>(".hero-orbit");
    const organic = hero?.querySelector<HTMLElement>(".hero-organic");
    page.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }); },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    page.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    function moveHero(event: PointerEvent) {
      if (!hero || event.pointerType === "touch") return;
      const horizontal = (event.clientX / window.innerWidth - 0.5) * 8;
      const vertical = (event.clientY / window.innerHeight - 0.5) * 8;
      orbit?.style.setProperty("--hero-shift-x", `${horizontal}px`);
      orbit?.style.setProperty("--hero-shift-y", `${vertical}px`);
      organic?.style.setProperty("--organic-shift-x", `${horizontal * -0.35}px`);
      organic?.style.setProperty("--organic-shift-y", `${vertical * -0.35}px`);
    }
    window.addEventListener("pointermove", moveHero, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("pointermove", moveHero); page.classList.remove("reveal-ready"); };
  }, []);
  return null;
}
