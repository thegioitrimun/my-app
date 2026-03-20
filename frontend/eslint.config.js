import js from "@eslint/js";
import reactRefresh from "eslint-plugin-react-refresh";
import hooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";
import { fixupPluginRules } from "@eslint/compat";
import react from "eslint-plugin-react";

const fixedHooks = fixupPluginRules(hooks);

export default tseslint.config(
  { ignores: ["dist/**/*", "node_modules/**/*"] },
  js.configs.recommended,
  reactRefresh.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: {
      react,
      "react-hooks": fixedHooks,
    },
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      ...react.configs.flat.recommended.rules,
      ...fixedHooks.configs.recommended.rules,
      "react/react-in-jsx-scope": "off",
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "error",
    },
  }
);
