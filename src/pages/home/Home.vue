<script setup lang="ts">
import Heading from "@/components/Heading.vue";

import BackgroundImage from "@/assets/backgrounds/background-home.png";
import LogoTransparent from "@/assets/logo_transparent.png";

import ClockGraphic from "./ClockGraphic.vue";
import PeopleGraphic from "./PeopleGraphic.vue";

import { ref, onMounted, onUnmounted } from "vue";

const height = ref("0px");
function updateHeight() {
	height.value = `${Math.min(window.innerHeight, window.innerWidth * 0.5625)}px`;
}

onMounted(() => {
	updateHeight();
	addEventListener("resize", updateHeight);
});

onUnmounted(() => {
	removeEventListener("resize", updateHeight);
});
</script>

<template>
	<Heading
		:style="{
			backgroundImage: `url('${BackgroundImage}')`,
			minHeight: height,
			backgroundPosition: 'bottom'
		}"
	>
		<div class="c-display-card-content">
			<img
				id="LOGO_IMG"
				:src="LogoTransparent"
			>
			<div class="c-pages-button-list">
				<RouterLink
					class="button"
					to="/join/"
				>
					Join us!
				</RouterLink>
				<RouterLink
					class="button"
					to="/events/"
				>
					Events
				</RouterLink>
				<a
					class="button"
					href="https://www.redbubble.com/people/oxford-physsoc/shop"
					target="_blank"
				>
					Merch
				</a>
			</div>
		</div>
	</Heading>
	<div class="c-content-card">
		<span>
			Ever since our founding over 90 years ago, we have been committed to serving the
			Physics community in Oxford. We are focused on broadening our members' Physics
			education and promoting career opportunities, and we provide a strong sense of
			community to Physicists as well as other STEM students. For more information
			about our events, please see the <a href="/events">Events Tab</a>.
		</span>
		<br>
		<br>
		<div class="c-container-infographics">
			<ClockGraphic />
			<PeopleGraphic />
		</div>
	</div>
</template>

<style scoped>
.c-content-card {
	margin-top: 50px;
	text-align: justify;
}

.c-container-infographics {
	display: flex;
	flex-wrap: wrap;
	max-width: 800px;
	width: 100%;
	gap: 20px;
	justify-content: space-evenly;
	margin-top: 30px;
	margin-bottom: 50px;
}

.c-display-card-content {
	display: flex;
	align-items: center;
	justify-content: space-evenly;
	flex-direction: column;

	flex-grow: 1;
}

.c-pages-button-list {
	display: flex;
	gap: 20px;
	margin-top: 30px;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
}

.button {
	text-decoration: none;
}

#LOGO_IMG {
	width: 40vw;
	margin: 50px;
	max-width: 60vh;
	filter: drop-shadow(0 0 10px black);
	animation: linear infinite rotate 30s;
}

@keyframes rotate {
	0% {
		transform: rotate(0);
	}
	100% {
		transform: rotate(360deg);
	}
}

@media screen and (max-width: 750px) {
	.c-pages-button-list {
		grid-template-columns: 150px 150px;
	}
}
</style>