/**
 * Whether a click is a plain click of the main button, with no modifier key held. A link leaves any other click to the
 * browser, such as Ctrl+click (Cmd+click on macOS) for a new tab, so its click handler returns before
 * `preventDefault()`.
 */
export function isPlainClick(event: MouseEvent): boolean {
    return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
}
