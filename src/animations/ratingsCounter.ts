/**
 * Animates the character rating section when it enters the viewport.
 *
 * 1. Finds the ratings section.
 * 2. Sets the initial state: empty bars and numbers at 0.
 * 3. Waits until the section becomes visible in the viewport.
 * 4. When visible: fills the rating bars and counts the numbers up.
 * 5. When hidden again: resets the ratings so the animation can replay.
 */

export function animateRatingsOnScroll(): void {
  const ratingsSection =
    document.querySelector<HTMLElement>(".featuresRatings");

  if (ratingsSection === null) {
    return;
  }

  const ratingItems = document.querySelectorAll<HTMLElement>(".ratingItem");

  let barTimeouts: number[] = [];
  let hasPlayed = false;

  function clearBarTimeouts(): void {
    barTimeouts.forEach((timeoutId) => {
      window.clearTimeout(timeoutId);
    });

    barTimeouts = [];
  }

  function resetRatings(): void {
    clearBarTimeouts();
    hasPlayed = false;

    ratingItems.forEach((item) => {
      const bars = item.querySelectorAll<HTMLElement>(".ratingItemBar");
      const number = item.querySelector<HTMLElement>(".ratingItemNumber");

      bars.forEach((bar) => {
        bar.classList.remove("is-filled");
      });

      if (number !== null) {
        number.textContent = "0";
      }
    });
  }

  function animateNumber(
    numberElement: HTMLElement,
    targetValue: number,
  ): void {
    let currentValue = 0;
    const duration = 900;
    const startTime = performance.now();

    function updateNumber(currentTime: number): void {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);

      currentValue = Math.round(targetValue * progress);
      numberElement.textContent = String(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    }

    requestAnimationFrame(updateNumber);
  }

  function playRatings(): void {
    if (hasPlayed) {
      return;
    }

    hasPlayed = true;
    clearBarTimeouts();

    ratingItems.forEach((item) => {
      const rating = Number(item.dataset.rating);
      const bars = Array.from(
        item.querySelectorAll<HTMLElement>(".ratingItemBar"),
      );
      const number = item.querySelector<HTMLElement>(".ratingItemNumber");

      if (Number.isNaN(rating)) {
        return;
      }

      const filledBars = Math.round((rating / 100) * bars.length);

      bars.forEach((bar, index) => {
        const timeoutId = window.setTimeout(() => {
          if (index < filledBars) {
            bar.classList.add("is-filled");
          }
        }, index * 70);

        barTimeouts.push(timeoutId);
      });

      if (number !== null) {
        animateNumber(number, rating);
      }
    });
  }

  resetRatings();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          playRatings();
          return;
        }

        resetRatings();
      });
    },
    {
      threshold: 0.65,
    },
  );

  observer.observe(ratingsSection);
}
