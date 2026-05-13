import { gsap } from "gsap";

type LetterPair = [string, string];

/**
 * Animates the Turtles SVG logo from the center outward.
 *
 * 1. Finds the middle T and keeps it visible from the start.
 * 2. Groups the remaining letters into pairs on each side of the center.
 * 3. Calculates how far each letter needs to move to start behind the middle T.
 * 4. Places the letters behind the middle T with opacity set to 0.
 * 5. Uses GSAP to slide each pair straight out on the x-axis into place.
 * 6. Adds a small landing pop as the letters settle into their final positions.
 */

export function animateTurtlesLogo(): void {
  const centerLetter = document.querySelector<SVGPathElement>("#letterT2");

  if (!centerLetter) {
    return;
  }

  const letterPairs: LetterPair[] = [
    ["#letterR", "#letterL"],
    ["#letterU", "#letterE"],
    ["#letterT", "#letterS"],
  ];

  const centerBox = centerLetter.getBBox();
  const centerX = centerBox.x + centerBox.width / 2;

  // The middle T stays visible and fixed from the start.
  gsap.set(centerLetter, {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transformOrigin: "center center",
  });

  // Place every other letter behind the middle T.
  letterPairs.flat().forEach((selector) => {
    const letter = document.querySelector<SVGPathElement>(selector);

    if (!letter) {
      return;
    }

    const letterBox = letter.getBBox();
    const letterX = letterBox.x + letterBox.width / 2;
    const distanceToCenter = centerX - letterX;

    gsap.set(letter, {
      x: distanceToCenter,
      y: 0,
      opacity: 0,
      scale: 1,
      transformOrigin: "center center",
    });
  });

  const timeline = gsap.timeline();

  // Small pause before the logo builds out from the middle T.
  timeline.to({}, { duration: 0.35 });

  // Build the logo outwards from the middle.
  letterPairs.forEach((pair) => {
    // Slide straight out on the x-axis.
    timeline.to(pair, {
      x: 0,
      y: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.04,
      ease: "power4.out",
    });

    // Tiny landing pop.
    timeline.to(
      pair,
      {
        scale: 1,
        duration: 0.1,
        stagger: 0.04,
        ease: "power2.out",
      },
      "-=0.08",
    );

    // Snap back to final size.
    timeline.to(pair, {
      scale: 1,
      duration: 0.14,
      stagger: 0.04,
      ease: "back.out(2.5)",
    });
  });
}
