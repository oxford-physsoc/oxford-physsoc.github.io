import type { DefineComponent } from "vue";

import HomeVue from "./home/Home.vue";
import JoinVue from "./join/Join.vue";
import EventsVue from "./events/Events.vue";
import CommitteeVue from "./committee/Committee.vue";
import SponsorsVue from "./sponsors/Sponsors.vue";
import ArchiveVue from "./archive/Archive.vue";

export interface PageDBEntry {
	url: string
	name: string,
	// eslint-disable-next-line @typescript-eslint/no-empty-object-type
	pageBody: DefineComponent<{}, {}, any>,
}

export const Pages = [{
	url: "/",
	name: "Home",
	pageBody: HomeVue,
},
{
	url: "/join/",
	name: "Join us!",
	pageBody: JoinVue,
},
{
	url: "/events/",
	name: "Events",
	pageBody: EventsVue,
},
{
	url: "/committee/",
	name: "Committee",
	pageBody: CommitteeVue,
},
{
	url: "/sponsors/",
	name: "Sponsors",
	pageBody: SponsorsVue,
},
{
	url: "/archive/",
	name: "Archive",
	pageBody: ArchiveVue,
}] as const;