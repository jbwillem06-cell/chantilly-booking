export const palette = {
  blue: "#2666FF",
  yellow: "#FFD84D",
  green: "#2DD4A6",
  navy: "#031B43",
  cream: "#FFF8EA",
  sky: "#8FE4FF",
  lime: "#C5FF7D",
  white: "#FFFFFF",
} as const;

export const radii = {
  pill: "999px",
  card: "32px",
  bubble: "40px",
} as const;

export const shadows = {
  card: "0 24px 60px rgba(3, 27, 67, 0.15)",
  soft: "0 18px 40px rgba(38, 102, 255, 0.15)",
} as const;

export const gradients = {
  sunrise: "from-brand-blue via-brand-sky to-brand-lime",
  citrus: "from-brand-yellow via-brand-lime to-brand-green",
  ocean: "from-brand-blue to-brand-green",
} as const;

export const typography = {
  hero: "text-4xl sm:text-5xl font-semibold leading-tight",
  section: "text-2xl font-semibold",
  body: "text-base text-brand-navy/80",
} as const;

export type BrandColor = keyof typeof palette;
