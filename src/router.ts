import { createWebHistory, createRouter } from "vue-router";

import { Pages } from "./pages/page-list.ts";

import NotFound from "./pages/404/404.vue";

const routes = [
	...Pages.map(x => ({
		path: x.url,
		name: x.name,
		component: x.pageBody,
	})),
	{ path: "/:pathMatch(.*)*", name: "NotFound", component: NotFound },
];

const router = createRouter({
	history: createWebHistory(),
	routes,
});

export default router;