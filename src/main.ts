import { createApp } from "vue";
import router from "./router.ts";
import App from "./components/App.vue";
import "./style.css";

createApp(App)
	.use(router)
	.mount("#app");