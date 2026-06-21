/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        nova: {
          bg: "#050509",
          card: "#11111a",
          cardSoft: "#181824",
          red: "#ff2f6d",
          purple: "#8b5cf6",
          blue: "#38bdf8"
        }
      },
      boxShadow: {
        glow: "0 0 45px rgba(255, 47, 109, 0.18)",
        card: "0 18px 60px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        "nova-gradient": "radial-gradient(circle at top left, rgba(255,47,109,.18), transparent 28%), radial-gradient(circle at top right, rgba(139,92,246,.15), transparent 30%), linear-gradient(180deg, #050509 0%, #08080d 55%, #050509 100%)"
      }
    }
  },
  plugins: []
};
