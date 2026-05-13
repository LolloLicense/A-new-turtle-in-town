import { gsap } from "gsap";

/**
 * Animates the Artemisia SVG logo when it enters the viewport.
 *
 * 1. Finds the SVG logo and all letter paths.
 * 2. Sets the letters to a hidden start state with opacity, blur, scale and red fill.
 * 3. Waits until the logo becomes visible in the viewport.
 * 4. When visible: reveals the letters with a staggered GSAP animation from the center.
 * 5. Changes the letter fill from red to yellow as the letters snap into place.
 * 6. When hidden again: resets the logo so the animation can replay.
 */

export function animateArtemisiaLogoOnScroll(): void {
  const logo = document.querySelector<SVGElement>(".artemisiaLogo");
  const letters = gsap.utils.toArray<SVGPathElement>(".artemisiaLetter");

  if (!logo || letters.length === 0) {
    return;
  }

  function resetLogo(): void {
    gsap.set(letters, {
      opacity: 0,
      y: 24,
      scale: 0.85,
      filter: "blur(6px)",
      fill: "#fb0f0f",
      transformOrigin: "center",
    });
  }

  function playLogoAnimation(): void {
    gsap.killTweensOf(letters);

    const timeline = gsap.timeline();

    timeline.to(letters, {
      opacity: 1,
      y: 0,
      scale: 1.05,
      filter: "blur(0px)",
      duration: 0.35,
      stagger: {
        each: 0.045,
        from: "center",
      },
      ease: "power4.out",
    });

    timeline.to(
      letters,
      {
        scale: 1,
        fill: "#ffbf00",
        duration: 0.18,
        stagger: {
          each: 0.045,
          from: "center",
        },
        ease: "power2.out",
      },
      "-=0.1",
    );
  }

  resetLogo();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          playLogoAnimation();
          return;
        }

        resetLogo();
      });
    },
    {
      threshold: 0.45,
    },
  );

  observer.observe(logo);
}
