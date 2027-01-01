const text = (size, lineHeight, fontWeight, letterSpacing = "0px") => [
  size,
  { lineHeight, fontWeight, letterSpacing },
];

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2E7D32",
        "on-primary": "#FFFFFF",
        "primary-soft": "#338537",
        "primary-deep": "#1B5E20",
        "primary-container": "#EAF4E3",
        "on-primary-container": "#002204",
        surface: "#FAF8F2",
        "surface-card": "#FFFFFF",
        "surface-muted": "#EDF3E5",
        "surface-glow": "#F5F7EE",
        "surface-leaf": "#EAF3E2",
        "on-surface": "#212121",
        "on-surface-muted": "#43493F",
        "outline-variant": "#C3C8BC",
      },
      borderRadius: { sm: "8px", DEFAULT: "12px", md: "12px", lg: "16px" },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "40px",
      },
      fontFamily: {
        headline: ['"Noto Sans"', "sans-serif"],
        body: ['"Noto Sans"', "sans-serif"],
        label: ['"Noto Sans"', "sans-serif"],
      },
      fontSize: {
        "display-lg": text("36px", "44px", "700", "-0.5px"),
        "headline-lg": text("28px", "36px", "700", "-0.25px"),
        "headline-md": text("22px", "30px", "700"),
        "title-lg": text("20px", "28px", "600"),
        "title-md": text("18px", "26px", "600"),
        "body-lg": text("18px", "28px", "400"),
        "body-md": text("16px", "24px", "400"),
        "label-lg": text("16px", "22px", "600", "0.1px"),
        "label-md": text("14px", "20px", "600", "0.1px"),
      },
      boxShadow: {
        "clay-card":
          "inset 0 2px 4px rgba(255,255,255,0.85), 0 8px 20px -6px rgba(46,125,50,0.14)",
        "clay-btn":
          "inset 0 2px 3px rgba(255,255,255,0.35), 0 8px 18px -4px rgba(46,125,50,0.28)",
      },
    },
  },
  plugins: [],
};