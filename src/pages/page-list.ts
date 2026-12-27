export interface PageDBEntry {
	url: string
	name: string
}

export const Pages = [{
	url: "/",
	name: "Home"
},
{
	url: "/join/",
	name: "Join us!"
},
{
	url: "/events/",
	name: "Events"
},
{
	url: "/committee/",
	name: "Committee"
},
{
	url: "/sponsors/",
	name: "Sponsors"
},
{
	url: "/archive/",
	name: "Archive"
}] as const;