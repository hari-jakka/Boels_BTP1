import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";


export default defineConfig([
  {
    ignores: [
      'webapp/test'
    ]
  },
  { files: ["./webapp/**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"] },
  { files: ["./webapp/**/*.js"], languageOptions: { sourceType: "script" } },
  { files: ["./webapp/**/*.{js,mjs,cjs}"], languageOptions: { globals: globals.browser } },
]);