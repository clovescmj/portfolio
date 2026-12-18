/**
 * Hides what an overlay is taking the place of (a card, the home's hero) only once the overlay
 * has been drawn for a couple of frames. The overlay's layer and pictures are new elements:
 * Chrome can take a frame to draw them, and with the original already hidden that frame is
 * empty, which shows as a flash as the click opens it. Under the overlay the original is
 * identical, so while it is still there a late frame costs nothing. Returns a cancel.
 */
export function hideOnceCovered(el: HTMLElement): () => void {
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => {
      el.style.visibility = "hidden";
    });
  });
  return () => cancelAnimationFrame(frame);
}
