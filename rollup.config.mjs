import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

const dev = process.env.ROLLUP_WATCH === "true";
const demo = process.env.DEMO === "true";

const card = {
  input: "src/unifi-device-card.ts",
  output: {
    file: "dist/unifi-device-card.js",
    format: "es",
    sourcemap: dev,
  },
  plugins: [
    resolve(),
    typescript({ include: ["src/**/*.ts"], noEmitOnError: true }),
    !dev && terser({ format: { comments: false } }),
  ],
};

// Development preview with a mocked Home Assistant (npm run demo).
const demoBundle = {
  input: "demo/demo.ts",
  output: { file: "demo/dist/demo.js", format: "es" },
  plugins: [resolve(), typescript({ include: ["src/**/*.ts", "test/**/*.ts", "demo/**/*.ts"], noEmitOnError: true })],
};

export default demo ? demoBundle : card;
