import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function createScrollExperience() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return () => undefined;

  const context = gsap.context(() => {
    gsap.from(".hero-copy > *", {
      yPercent: 115,
      clipPath: "inset(0 0 100% 0)",
      duration: 1.15,
      stagger: 0.09,
      ease: "power4.out",
      delay: 0.15,
    });

    gsap.from(".hero-mark", {
      opacity: 0,
      scale: 0.82,
      rotate: -8,
      duration: 1.4,
      ease: "power3.out",
    });

    gsap.utils.toArray<HTMLElement>(
      ".section-label, .split-heading > *, .section-intro > *, .reference-section-heading, .project-card, .about-copy > *, .about-visual, .skill-row, .approach-item, .contact-content > *",
    ).forEach((element) => {
      gsap.from(element, {
        y: 26,
        autoAlpha: 0,
        duration: 0.72,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true,
        },
      });
    });

    gsap.from(".project-row", {
      y: 28,
      opacity: 0,
      stagger: 0.12,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: ".project-list", start: "top 82%", once: true },
    });

    gsap.to(".hero-mark", {
      yPercent: 18,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  });

  return () => context.revert();
}
