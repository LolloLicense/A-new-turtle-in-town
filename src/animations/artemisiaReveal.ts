import { gsap } from "gsap";

/**
 * Reveals the character image when it enters the viewport.
 *
 * 1. Finds the image with the `.imgReveal` class.
 * 2. Sets the image to a small start state with scale and vertical offset.
 * 3. Waits until the image becomes visible in the viewport.
 * 4. When visible: scales the image up with a stepped reveal animation.
 * 5. When the reveal is complete: starts a repeating heartbeat pulse.
 * 6. When hidden again: stops the heartbeat and resets the image.
 */

export function animateImageRevealOnScroll(): void {
  const image = document.querySelector<HTMLImageElement>(".imgReveal");

  if (!image) {
    return;
  }

  let heartbeatTimeline: gsap.core.Timeline | null = null;

  function resetImage(): void {
    if (heartbeatTimeline) {
      heartbeatTimeline.kill();
      heartbeatTimeline = null;
    }

    gsap.killTweensOf(image);

    gsap.set(image, {
      scale: 0.1,
      y: 32,
      transformOrigin: "center center",
    });
  }

  function startHeartbeat(): void {
    heartbeatTimeline = gsap.timeline({
      repeat: -1,
      repeatDelay: 1.2,
    });

    heartbeatTimeline
      .to(image, {
        scale: 1.06,
        duration: 0.12,
        ease: "power2.out",
      })
      .to(image, {
        scale: 1,
        duration: 0.14,
        ease: "power2.in",
      })
      .to(image, {
        scale: 1.035,
        duration: 0.1,
        ease: "power2.out",
      })
      .to(image, {
        scale: 1,
        duration: 0.16,
        ease: "power2.in",
      });
  }

  function revealImage(): void {
    if (heartbeatTimeline) {
      heartbeatTimeline.kill();
      heartbeatTimeline = null;
    }

    gsap.killTweensOf(image);

    gsap.to(image, {
      scale: 1,
      y: 0,
      duration: 0.9,
      ease: "steps(6)",
      onComplete: startHeartbeat,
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
