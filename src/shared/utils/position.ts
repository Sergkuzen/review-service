export function getRelativePosition(element: HTMLElement, parent: HTMLElement) {
  const elementRect = element.getBoundingClientRect();
  const parentRect = parent.getBoundingClientRect();

  return {
    left: elementRect.left - parentRect.left,
    top: elementRect.top - parentRect.top,
    right: elementRect.right - parentRect.left,
    bottom: elementRect.bottom - parentRect.top,
    width: elementRect.width,
    height: elementRect.height
  };
}