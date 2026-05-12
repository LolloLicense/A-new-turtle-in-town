export function animateRatingsOnScroll(): void {
  const ratingsSection =
    document.querySelector<HTMLElement>(".featuresRatings");

  if (!ratingsSection) {
    return;
  }

  const ratingItems = document.querySelectorAll<HTMLElement>(".ratingItem");

  function resetRatings(): void {
    ratingItems.forEach((item) => {
      const bars = item.querySelectorAll<HTMLElement>(".ratingItemBar");
      const number = item.querySelector<HTMLElement>(".ratingItemNumber");

      bars.forEach((bar) => {
        bar.classList.remove("is-filled");
      });

      if (number) {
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
        window.setTimeout(() => {
          if (index < filledBars) {
            bar.classList.add("is-filled");
          }
        }, index * 70);
      });

      if (number) {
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
