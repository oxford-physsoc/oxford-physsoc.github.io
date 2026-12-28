import { ViteSSG } from "vite-ssg";
import { routes } from "./router.ts";
import App from "./components/App.vue";
import "./style.css";

export const createApp = ViteSSG(
	App,
	{ routes },
);