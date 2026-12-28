import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
	globalIgnores(["**/dist/"]),
	{
		files: ["**/*.{js,mjs,cjs,ts,mts,cts,vue}"],
		plugins: { js, tseslint },
		extends: [
			"js/recommended",
			tseslint.configs.strict,
			tseslint.configs.stylistic
		],
		languageOptions: {
			globals: {
				...globals.browser,
				"definePage": "readonly",
			}
		},
		rules: {
			"@typescript-eslint/no-unsafe-assignment": "off",
			"@typescript-eslint/no-unsafe-return": "off",
			"@typescript-eslint/no-explicit-any": "off",
			"@typescript-eslint/ban-ts-comment": "off",
			"@typescript-eslint/no-unused-vars": ["error"],
			"no-console": "warn",
			"no-template-curly-in-string": "warn",
			"array-callback-return": "error",
			complexity: "warn",
			"consistent-return": "error",
			"dot-location": ["error", "property"],
			"dot-notation": "error",
			"eol-last": ["warn", "never"],
			eqeqeq: "error",

			"no-else-return": ["error", {
				allowElseIf: false,
			}],
			"no-empty-function": "error",
			"no-eval": "error",
			"no-extra-bind": "error",
			"no-extra-label": "error",
			"no-floating-decimal": "error",
			"no-implicit-coercion": "error",
			"no-implied-eval": "error",
			"no-invalid-this": "error",
			"no-iterator": "error",
			"no-labels": "error",
			"no-lone-blocks": "error",
			"no-loop-func": "error",
			"no-multi-spaces": "error",
			"no-multi-str": "error",
			"no-new": "error",
			"no-new-func": "error",
			"no-new-wrappers": "error",
			"no-octal-escape": "error",
			"no-param-reassign": "error",
			"no-proto": "error",
			"no-return-await": "error",
			"no-script-url": "error",
			"no-self-compare": "error",
			"no-sequences": "error",
			"no-unmodified-loop-condition": "error",
			"no-unused-expressions": "error",
			"no-useless-call": "error",
			"no-useless-catch": "error",
			"no-useless-concat": "error",
			"no-useless-return": "error",
			"no-with": "error",
			radix: "warn",
			"require-await": "error",
			"require-unicode-regexp": "error",
			"wrap-iife": "error",
			yoda: "error",
			"no-label-var": "error",
			"no-shadow": "off",
			"no-shadow-restricted-names": "error",
			"no-undef": "off",
			"no-unused-vars": "off",
			"array-bracket-spacing": "error",
			"block-spacing": "error",

			"brace-style": ["error", "1tbs", {
				allowSingleLine: true,
			}],

			"comma-spacing": "error",
			"comma-style": "error",
			"computed-property-spacing": "error",
			"consistent-this": "error",
			"func-call-spacing": "error",
			"id-blacklist": ["error", "ret", "helper", "temp", "tmp"],

			indent: ["warn", "tab", {
				SwitchCase: 1,
			}],

			"key-spacing": "error",
			"keyword-spacing": "error",
			"line-comment-position": "error",

			"lines-between-class-members": ["error", "always", {
				exceptAfterSingleLine: true,
			}],

			"max-depth": "warn",

			"max-len": ["warn", {
				code: 120,
			}],

			"max-params": ["warn", 4],

			"max-statements-per-line": ["error", {
				max: 1,
			}],

			"multiline-comment-style": "off",
			"new-parens": "error",
			"no-inline-comments": "error",
			"no-lonely-if": "error",
			"no-mixed-spaces-and-tabs": "error",
			"no-multi-assign": "warn",
			"no-multiple-empty-lines": "error",
			"no-negated-condition": "error",
			"no-nested-ternary": "error",
			"no-new-object": "error",
			"no-trailing-spaces": "warn",
			"no-unneeded-ternary": "error",
			"no-whitespace-before-property": "error",
			"object-curly-spacing": ["error", "always"],
			"operator-assignment": "error",

			"operator-linebreak": ["error", "after", {
				overrides: {
					"?": "before",
					":": "before",
				},
			}],

			quotes: ["error", "double", {
				avoidEscape: true,
				allowTemplateLiterals: true,
			}],

			semi: "warn",
			"semi-spacing": "error",
			"space-before-blocks": "error",
			"space-before-function-paren": ["error", "never"],
			"space-in-parens": "error",
			"space-infix-ops": "error",
			strict: ["error", "global"],
			"switch-colon-spacing": "error",
			"template-tag-spacing": "error",
			"arrow-body-style": "error",
			"arrow-parens": ["error", "as-needed"],
			"arrow-spacing": "error",

			"no-confusing-arrow": ["error", {
				allowParens: true,
			}],

			"no-duplicate-imports": "error",
			"no-useless-computed-key": "error",
			"no-useless-constructor": "error",
			"no-var": "error",
			"object-shorthand": "error",
			"prefer-arrow-callback": "error",
			"prefer-const": "error",
			"prefer-rest-params": "error",
			"prefer-spread": "error",
			"rest-spread-spacing": "error",
			"template-curly-spacing": "error",
			"prefer-template": "error"
		}
	},
	{
		files: ["**/*.vue"],
		plugins: { js, tseslint, pluginVue },
		extends: [
			"js/recommended",
			tseslint.configs.strict,
			tseslint.configs.stylistic,
			pluginVue.configs["flat/recommended"]
		],
		languageOptions: {
			globals: globals.browser,
			parser: vueParser,
			parserOptions: {
				"parser": {
					// Script parser for `<script>`
					"js": "espree",
					// Script parser for `<script lang="ts">`
					"ts": tseslint.parser,
					// Script parser for vue directives (e.g. `v-if=` or `:attribute=`)
					// and vue interpolations (e.g. `{{variable}}`).
					// If not specified, the parser determined by `<script lang ="...">` is used.
					"<template>": "espree",
				}
			}
		},
		rules: {
			"vue/multi-word-component-names": "off",
			"vue/one-component-per-file": "error",
			"vue/component-definition-name-casing": "warn",
			"vue/order-in-components": "warn",
			"vue/require-prop-type-constructor": "warn",
			"vue/require-default-prop": "warn",
			"vue/html-indent": ["warn", "tab"],
			"vue/html-comment-content-newline": "warn",
			"vue/html-comment-content-spacing": "warn",
			"vue/html-comment-indent": "warn",
			"vue/padding-line-between-blocks": "warn",
			"vue/block-tag-newline": "warn",
			"vue/no-multiple-objects-in-class": "warn",
			"vue/no-v-html": "off",
			"vue/no-multiple-template-root": "off",
			"vue/no-setup-props-destructure": "off",
			"vue/no-v-for-template-key": "off",
			"vue/no-v-for-template-key-on-child": "error",
			"max-len": "off",
		}
	},
]);