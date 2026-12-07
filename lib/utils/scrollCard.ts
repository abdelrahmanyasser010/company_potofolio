export function scrollCardInTrack(
  track: HTMLElement | null,
  index: number,
  dir: "rtl" | "ltr"
) {
  if (!track) return;
  const card = track.children[index] as HTMLElement | undefined;
  if (!card) return;
  const cardRect = card.getBoundingClientRect();
  const trackRect = track.getBoundingClientRect();
  const delta = dir === "rtl" ? cardRect.right - trackRect.right : cardRect.left - trackRect.left;
  track.scrollBy({ left: delta, behavior: "smooth" });
}
