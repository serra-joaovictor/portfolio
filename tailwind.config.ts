import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    primary: "#050505",
                    secondary: "#0c0c0c",
                    tertiary: "#141414",
                    card: "#0f0f0f",
                    elevated: "#181818",
                },
                accent: {
                    DEFAULT: "#10B981",
                    light: "#34D399",
                    dark: "#059669",
                    glow: "rgba(16, 185, 129, 0.15)",
                    muted: "rgba(16, 185, 129, 0.08)",
                },
                text: {
                    primary: "#FAFAFA",
                    secondary: "#A1A1AA",
                    muted: "#52525B",
                },
                border: {
                    DEFAULT: "#1E1E1E",
                    hover: "#2A2A2A",
                    accent: "rgba(16, 185, 129, 0.2)",
                },
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
                display: ["Space Grotesk", "system-ui", "sans-serif"],
                mono: ["JetBrains Mono", "monospace"],
            },
            animation: {
                "fade-in": "fadeIn 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
                "fade-in-up": "fadeInUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
                "slide-up": "slideUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
                "pulse-glow": "pulseGlow 4s ease-in-out infinite",
                "pulse-slow": "pulseSlow 6s ease-in-out infinite",
                float: "float 8s ease-in-out infinite",
                "float-delayed": "float 8s ease-in-out 2s infinite",
                shimmer: "shimmer 3s ease-in-out infinite",
                "border-glow": "borderGlow 4s ease-in-out infinite",
                "rotate-slow": "rotateSlow 30s linear infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                fadeInUp: {
                    "0%": { opacity: "0", transform: "translateY(40px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                slideUp: {
                    "0%": { opacity: "0", transform: "translateY(24px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                pulseGlow: {
                    "0%, 100%": { boxShadow: "0 0 30px rgba(16,185,129,0.08)" },
                    "50%": { boxShadow: "0 0 60px rgba(16,185,129,0.2)" },
                },
                pulseSlow: {
                    "0%, 100%": { opacity: "0.4" },
                    "50%": { opacity: "0.8" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
                    "50%": { transform: "translateY(-25px) rotate(1deg)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
                borderGlow: {
                    "0%, 100%": { borderColor: "rgba(16,185,129,0.1)" },
                    "50%": { borderColor: "rgba(16,185,129,0.35)" },
                },
                rotateSlow: {
                    "0%": { transform: "rotate(0deg)" },
                    "100%": { transform: "rotate(360deg)" },
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic": "conic-gradient(var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};

export default config;
