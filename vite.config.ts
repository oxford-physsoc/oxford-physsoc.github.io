/// <reference types="vite-ssg" />

import { resolve } from "path";
import VueRouter from "vue-router/vite";

import { defineConfig } from "vite";

import checker from "vite-plugin-checker";
import eslint from "vite-plugin-eslint";
import vue from "@vitejs/plugin-vue";
import { rename, rmdir } from "node:fs/promises";

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		VueRouter(),
		vue(),
		eslint(),
		checker({ typescript: true }),
	],
	base: "/",
	resolve: {
		alias: {
			"@": resolve(__dirname, "./src")
		},
		tsconfigPaths: true,
	},
	ssgOptions: {
		dirStyle: "nested",
		async onFinished() {
			await rename("dist/404/index.html", "dist/404.html");
			await rmdir("dist/404");
		},
	},
});