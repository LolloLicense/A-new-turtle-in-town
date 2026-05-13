/**
 * Adds interactive tooltips to the SVG sewer map.
 *
 * Markers show tooltip text on hover/focus and lock the tooltip on click,
 * tap or keyboard activation. Tooltip content is read from `data-text`.
 */

export function initSewerMap(): void {
  const wrapper = document.querySelector<HTMLElement>(".mapWrapper");
  const markers = document.querySelectorAll<SVGGElement>(".mapMarker");
  const tooltip = document.querySelector<HTMLElement>(".mapTooltip");
  const tooltipText = document.querySelector<HTMLElement>(".mapTooltipText");

  if (wrapper === null || tooltip === null || tooltipText === null) {
    return;
  }

  const mapWrapper = wrapper;
  const mapTooltip = tooltip;
  const mapTooltipText = tooltipText;

  function showTooltip(marker: SVGGElement): void {
    const markerBox = marker.getBoundingClientRect();
    const wrapperBox = mapWrapper.getBoundingClientRect();

    const markerCenterX = markerBox.left + markerBox.width / 2;
    const markerTopY = markerBox.top;

    const xPosition = markerCenterX - wrapperBox.left;
    const yPosition = markerTopY - wrapperBox.top;

    mapTooltipText.textContent = marker.dataset.text ?? "";

    mapTooltip.style.left = `${xPosition}px`;
    mapTooltip.style.top = `${yPosition}px`;

    mapTooltip.classList.add("isVisible");
  }

  function hideTooltip(): void {
    mapTooltip.classList.remove("isVisible");
  }

  let activeMarker: SVGGElement | null = null;

  markers.forEach((marker) => {
    marker.addEventListener("mouseenter", () => {
      showTooltip(marker);
    });

    marker.addEventListener("mouseleave", () => {
      if (activeMarker !== marker) {
        hideTooltip();
      }
    });

    marker.addEventListener("focus", () => {
      showTooltip(marker);
    });

    marker.addEventListener("blur", () => {
      if (activeMarker !== marker) {
        hideTooltip();
      }
    });

    marker.addEventListener("click", (event) => {
      event.stopPropagation();
      activeMarker = marker;
      showTooltip(marker);
    });

    marker.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activeMarker = marker;
        showTooltip(marker);
      }
    });
  });

  document.addEventListener("click", () => {
    activeMarker = null;
    hideTooltip();
  });
}
