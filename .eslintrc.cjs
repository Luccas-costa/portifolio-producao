const prettierConfig = require('./prettier.config.js')

module.exports = {
  root: true,
  extends: [
    'next/core-web-vitals',
    'next/typescript',
    '@rocketseat/eslint-config/react',
    'plugin:prettier/recommended',
  ],
  rules: {
    'prettier/prettier': ['error', prettierConfig],
  },
}
