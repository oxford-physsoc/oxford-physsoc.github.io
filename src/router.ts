import { Pages } from "./pages/page-list.ts";

import NotFound from "./pages/404/404.vue";

export const routes = [
	...Pages.map(x => ({
		path: x.url,
		name: x.name,
		component: x.pageBody,
	})),
	{ path: "/404/", name: "NotFoundPlaceholder", component: NotFound },
	{ path: "/:pathMatch(.*)*", name: "NotFound", component: NotFound },
];