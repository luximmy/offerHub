import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import prettier from 'eslint-plugin-prettier'
import configPrettier from 'eslint-config-prettier'
import globals from 'globals'

export default [
  js.configs.recommended,

  ...vue.configs['flat/recommended'],

  {
    files: ['**/*.{js,vue}'],
    languageOptions: {
      globals: globals.browser,
      ecmaVersion: 'latest',
      sourceType: 'module'
    }
  },

  {
    plugins: {
      prettier
    },
    rules: {
      'no-console': 'warn',
      'vue/multi-word-component-names': 'off',
      'prettier/prettier': 'error'
    }
  },

  configPrettier
]
