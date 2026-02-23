import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import tseslint from 'typescript-eslint'
import vueParser from 'vue-eslint-parser'
import prettier from 'eslint-plugin-prettier'
import configPrettier from 'eslint-config-prettier'
import globals from 'globals'

export default [
  js.configs.recommended,

  ...tseslint.configs.recommended,

  ...vue.configs['flat/recommended'],

  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser, // ✅ 必须
      parserOptions: {
        parser: tseslint.parser, // ✅ 让 <script lang="ts"> 可解析
        ecmaVersion: 'latest',
        sourceType: 'module'
      },
      globals: globals.browser
    }
  },

  {
    files: ['**/*.{ts,js}'],
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser
    }
  },

  {
    plugins: {
      prettier
    },
    rules: {
      'prettier/prettier': 'error'
    }
  },

  configPrettier
]
