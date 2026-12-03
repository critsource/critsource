/** The size of 1 rem in px, which browsers use unless the reader sets another font size. */
const remInPx = 16;

/**
 * Converts a size in px to rem, so it grows with the reader's font size setting.
 * @param value - The size, such as `24px`.
 * @returns The size in rem, such as `1.5rem`, `0` for `0px`, or the value as it is when it is not in px.
 */
export function pxToRem(value: string): string {
    const px = /^(-?\d*\.?\d+)px$/.exec(value)?.[1];

    if (px === undefined) {
        return value;
    }
    return Number(px) === 0 ? '0' : `${String(Number(px) / remInPx)}rem`;
}
