const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  js.configs.recommended,
  {
    files: ["assets/js/**/*.js"],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      globals: globals.browser,
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "warn",
      // Storage and audio calls may be blocked by the browser; ignoring that is deliberate.
      "no-empty": ["error", { allowEmptyCatch: true }],
    },
  },
];
