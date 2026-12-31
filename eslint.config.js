import js from '@eslint/js'
import globals from 'globals'
import hooks from 'eslint-plugin-react-hooks'
import ts from 'typescript-eslint'

export default ts.config(
  { ignores: ['dist', '.tmp', 'test-results', 'playwright-report'] },
  js.configs.recommended,
  ...ts.configs.strict,
  { files: ['{src,brand}/**/*.{ts,tsx}'], languageOptions: { globals: globals.browser } },
  {
    files: ['brand/*.mjs'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  { files: ['src/**/*.{ts,tsx}'], ...hooks.configs.flat.recommended }
)
