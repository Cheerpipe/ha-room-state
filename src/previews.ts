/** The drawings of the layouts, for the native image picker of the editor. */
const SOFT = 0.12;
const STRONG = 0.32;

const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  opacity: number,
  rx = 2.5,
) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" fill="INK" opacity="${opacity}"/>`;

const circle = (cx: number, cy: number, r: number, opacity: number) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="INK" opacity="${opacity}"/>`;

const line = (d: string) =>
  `<path d="${d}" stroke="INK" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="${STRONG}"/>`;

const DRAWINGS: Record<string, string> = {
  buttons:
    circle(15, 17, 6, STRONG) +
    rect(26, 11, 30, 4, STRONG) +
    rect(26, 18, 42, 4, SOFT) +
    [0, 1, 2, 3]
      .map((i) => rect(8 + i * 20, 31, 17, 20, i ? SOFT : STRONG, 4))
      .join(""),
  disc:
    `<circle cx="47" cy="23" r="16" stroke="INK" stroke-width="3" stroke-dasharray="21 4.1" stroke-dashoffset="10.5" opacity="${SOFT}"/>` +
    circle(47, 23, 11, STRONG) +
    [0, 1, 2, 3, 4]
      .map((i) => circle(25 + i * 11, 49, 4, i ? SOFT : STRONG))
      .join(""),
  bar:
    rect(8, 9, 20, 9, STRONG) +
    rect(30, 9, 38, 9, SOFT) +
    rect(70, 9, 16, 9, STRONG) +
    line("M9 50H26L34 32L44 28L54 27L64 33L70 50H86"),
  background:
    rect(8, 8, 20, 44, STRONG, 3) +
    rect(30, 8, 38, 44, SOFT, 3) +
    rect(70, 8, 16, 44, STRONG, 3) +
    line("M9 46H26L34 28L44 23L54 22L64 28L70 46H86"),
  log: [0, 1, 2]
    .map(
      (i) =>
        circle(14, 14 + i * 16, 5, STRONG) +
        rect(24, 10 + i * 16, 24, 3.5, STRONG, 1.5) +
        rect(24, 16 + i * 16, 34, 3, SOFT, 1.5) +
        rect(74, 12 + i * 16, 12, 3.5, STRONG, 1.5),
    )
    .join(""),
};

const draw = (layout: string, dark: boolean): string => {
  const [paper, ink, border] = dark
    ? ["#1C1C1C", "white", 0.24]
    : ["white", "black", 0.12];
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="94" height="60" viewBox="0 0 94 60" fill="none">` +
      `<rect width="94" height="60" rx="8" fill="${paper}"/>` +
      `<rect x="0.5" y="0.5" width="93" height="59" rx="7.5" stroke="${ink}" stroke-opacity="${border}"/>` +
      `${DRAWINGS[layout].replaceAll("INK", ink)}</svg>`,
  )}`;
};

export const layoutImage = (layout: string) => ({
  src: draw(layout, false),
  src_dark: draw(layout, true),
});
