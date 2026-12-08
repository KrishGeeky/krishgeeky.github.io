/** The command menu listens for this on `window`. */
export const PALETTE_EVENT = 'palette:open'

/** Opens the command menu from anywhere on the page. */
export function openPalette() {
  window.dispatchEvent(new Event(PALETTE_EVENT))
}
