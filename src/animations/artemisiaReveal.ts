import { gsap } from "gsap";

export function animateImageRevealOnScroll(): void {
  const image = document.querySelector<HTMLImageElement>(".imgReveal");

  if (!image) {
    return;
  }

  function resetImage(): void {
    gsap.set(image, {
      scale: 0.1,
      y: 32,
      transformOrigin: "center center",
    });
  }

  function revealImage(): void {
    gsap.killTweensOf(image);

    gsap.to(image, {
      scale: 1,
      y: 0,
      duration: 0.9,
      ease: "steps(6)",
    });
  }

  resetImage();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealImage();
          return;
        }

        resetImage();
      });
    },
    {
      threshold: 0.35,
    },
  );

  observer.observe(image);
}
