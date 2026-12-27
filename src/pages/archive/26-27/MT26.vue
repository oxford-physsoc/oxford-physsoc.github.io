<script setup lang="ts">
import EventDisplay from "@/pages/events/EventDisplay.vue";

import { EventEntry } from "@/pages/events/term-card";
import { MT26TermCard } from "./MT26termcard";

import { useTemplateRef, ref } from "vue";

const selectedEvent = ref<undefined | EventEntry>(undefined);
const eventDisplayElement = useTemplateRef("event-display");
function selectEvent(event: EventEntry) {
	if (!event.clickable) return;
	selectedEvent.value = event;
	requestAnimationFrame(() => {
		if (!eventDisplayElement.value) return;
		const Y = Math.min(
			// eslint-disable-next-line @typescript-eslint/restrict-plus-operands, @typescript-eslint/no-unsafe-argument
			eventDisplayElement.value.scrollHeight + eventDisplayElement.value.offsetTop,
			// eslint-disable-next-line @typescript-eslint/restrict-plus-operands, @typescript-eslint/no-unsafe-argument
			eventDisplayElement.value.offsetTop + window.innerHeight - 100
		);
		window.scrollTo(0, Y - window.innerHeight + 30);
	});
}
</script>

<template>
	<div class="c-content-card">
		<div id="term-card">
			<div
				v-for="(events, id) in MT26TermCard"
				:key="'term-card-entry-' + id"
				class="c-term-card-entry"
			>
				<span class="c-term-card__week-text">W{{ id }}</span>
				<div class="c-term-card__event-wrapper">
					<div
						v-for="event in events"
						:key="event.name"
						:class="{
							'c-term-card__event': true,
							'c-term-card__event--clickable': event.clickable
						}"
						@click="selectEvent(event)"
					>
						{{ event.name }}
						<br>
						<i>{{ event.dateAndTime }}</i>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div
		ref="event-display"
		class="c-content-card"
		:style="{
			'margin': '30px 0',
		}"
	>
		<span>
			↑ Click on an event above to see more details ↑
			<br>
		</span>
		<EventDisplay
			v-if="selectedEvent"
			:event="selectedEvent"
		/>
	</div>
</template>

<style scoped>
#term-card {
	display: grid;
	grid-template-columns: 1fr 1fr;
	border: 1px solid white;
	background: repeating-linear-gradient(45deg, #3338 0px, #4446 30px, #3338 60px);
	backdrop-filter: blur(1px);
	font-size: 18px;
}

.c-term-card-entry {
	width: 400px;
	display: flex;
	align-items: center;
	border: 1px solid white;
	padding: 10px;
	max-width: 80vw;
}

.c-term-card-entry:nth-child(even) {
	flex-direction: row-reverse;
}

.c-term-card-entry:nth-child(4n + 1) .c-term-card__week-text {
	color: #828fe8;
}

.c-term-card-entry:nth-child(4n + 2) .c-term-card__week-text,
.c-term-card-entry:nth-child(4n + 3) .c-term-card__week-text {
	color: #ddd;
}

.c-term-card-entry:nth-child(4n) .c-term-card__week-text {
	color: #eccc75;
}

.c-term-card__week-text {
	font-size: 3em;
	font-weight: bold;
}

.c-term-card__event-wrapper {
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;

	flex-grow: 1;
	font-size: 1.3em;
	line-height: 1.05;
	gap: 0.5em;
	padding: 0 10px;
}

.c-term-card__event-wrapper i {
	font-size: 0.75em;
	opacity: 0.8;
}

.c-term-card__event--clickable {
	text-decoration: underline;
	cursor: pointer;
}

@media screen and (max-width: 1050px) {
	#term-card {
		grid-template-columns: 1fr;
	}

	.c-term-card__week-text {
		font-size: 2em;
	}
}
</style>