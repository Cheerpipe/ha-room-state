/** Colors that the integration keeps for each overlay and moment. */

/** Black or white, whichever reads better on a `#rrggbb` color. */
export const textOn = (color: string): string => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(color.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luminance + 0.05) > (luminance + 0.05) / 0.05
    ? "#ffffff"
    : "#141414";
};

/**
 * The color as variables of its own, that the styles take as a default. A rule
 * on `--option-color` can then replace it without `!important`.
 */
export const colorVars = (
  color: string | undefined,
): Record<string, string> => ({
  // Without one, it must not take that of what contains it.
  "--_color": color ?? "initial",
  "--_text": color && /^#[\da-f]{6}$/i.test(color) ? textOn(color) : "initial",
});
