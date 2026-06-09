import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "dist/**",
      "src/assets/**",
      "tsconfig.tsbuildinfo",
    ],
  },
];

export default eslintConfig;
