/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#003087",
        "primary-dark": "#001f5e",
        accent: "#e8a000",
        "accent-light": "#ffd166",
        neutral: "#f5f5f5",
        dark: "#111827",
      },
      fontFamily: {
        heading: ["'Montserrat'", "sans-serif"],
        body: ["'Source Sans 3'", "sans-serif"],
      },
      animation: {
        "marquee": "marquee 30s linear infinite",
        "fade-up": "fadeUp 0.6s ease forwards",
        "pulse-ring": "pulseRing 2s ease-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        }
      }
    },
  },
  plugins: [],
}
