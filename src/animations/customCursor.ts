/**
 * Initializes the custom cursor.
 *
 * 1. Finds the custom cursor element.
 * 2. Moves the cursor element to follow the mouse position.
 * 3. Defines which elements should count as interactive.
 * 4. Adds a hover state when the mouse moves over an interactive element.
 * 5. Removes the hover state when the mouse leaves an interactive element.
 */

export function initCustomCursor(): void {
  const cursor = document.querySelector(
    ".customCursor",
  ) as HTMLDivElement | null;

  if (cursor === null) {
    return;
  }

  window.addEventListener("mousemove", (event: MouseEvent) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  const interactiveSelector =
    "a, button, input, textarea, select, [role='button']";

  document.addEventListener("mouseover", (event: MouseEvent) => {
    const target = event.target as Element | null;

    if (target?.closest(interactiveSelector)) {
      cursor.classList.add("isHovering");
    }
  });

  document.addEventListener("mouseout", (event: MouseEvent) => {
    const target = event.target as Element | null;

    if (target?.closest(interactiveSelector)) {
      cursor.classList.remove("isHovering");
    }
  });
}
