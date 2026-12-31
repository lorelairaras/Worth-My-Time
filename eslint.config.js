import js from '@eslint/js'
import globals from 'globals'
import hooks from 'eslint-plugin-react-hooks'
import ts from 'typescript-eslint'

/** Stops the files in one folder from importing the folders listed. */
const onlyFrom = (files, group) => ({
  files: [files],
  rules: {
    'no-restricted-imports': [
      'error',
      { patterns: [{ group, message: 'This folder must not depend on that one.' }] },
    ],
  },
})

export default ts.config(
  { ignores: ['dist', '.tmp', 'test-results', 'playwright-report'] },
  js.configs.recommended,
  ...ts.configs.strict,
  { files: ['{src,brand}/**/*.{ts,tsx}'], languageOptions: { globals: globals.browser } },
  {
    files: ['brand/*.mjs'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  { files: ['src/**/*.{ts,tsx}'], ...hooks.configs.flat.recommended },
  // Keeps calculations apart from screens, so either can change without breaking the other.
  onlyFrom('src/{form,text}/**', ['**/ui/**']),
  onlyFrom('src/engine/**', ['**/ui/**', '**/form/**', '**/text/**', '**/text'])
)
