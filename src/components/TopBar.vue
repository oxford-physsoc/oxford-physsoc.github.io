<script setup lang="ts">
import LogoImg from "@/assets/logo.png";
import MenuImg from "@/assets/icons/menu.svg";

import FbImg from "@/assets/icons/facebook.svg";
import InstaImg from "@/assets/icons/instagram.svg";
import MailImg from "@/assets/icons/mail.svg";
import YtImg from "@/assets/icons/youtube.svg";

import { Pages } from "@/pages/page-list";

import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";

const props = defineProps<{
	hidden?: boolean,
}>();

const scroll = ref(0);
const maxLogoSize = ref(60);
const maxTitleSize = ref(2.4);

const showMobileTabList = ref(false);

const route = useRoute();
watch(route, () => {
	showMobileTabList.value = false;
});

let getScroll: () => number;

onMounted(() => {
	getScroll = (function() {
		if (window.pageYOffset === undefined) {
			const scrollElement = document.documentElement || document.body;
			if (scrollElement) return () => scrollElement.scrollTop;
			return () => 0;
		}
		return () => window.pageYOffset;
	}());
	addEventListener("scroll", () => scroll.value = getScroll());
	maxTitleSize.value = Math.max(Math.min(innerWidth / 300, 2.4), 1.5);
	maxLogoSize.value = Math.max(Math.min(innerWidth / 12, 60), 40);
	addEventListener("resize", () => {
		maxTitleSize.value = Math.max(Math.min(innerWidth / 300, 2.4), 1.5);
		maxLogoSize.value = Math.max(Math.min(innerWidth / 12, 60), 40);
		if (innerWidth > 680) showMobileTabList.value = false;
	});
});
</script>

<template>
	<div
		:class="{
			'c-topbar': true,
			'c-topbar--fake': props.hidden
		}"
	>
		<div class="c-topbar__title">
			<img
				class="c-topbar__logo-image"
				:src="LogoImg"
				alt="OUPS logo"
			>
			Oxford Physics Society
		</div>
		<div class="c-topbar__social-buttons">
			<a
				href="https://www.instagram.com/oxfordphyssoc/"
				target="_blank"
				class="c-topbar__social-button"
			>
				<img
					:src="InstaImg"
				>
			</a>
			<a
				href="https://www.facebook.com/physsoc/"
				target="_blank"
				class="c-topbar__social-button"
			>
				<img
					:src="FbImg"
				>
			</a>
			<a
				href="https://www.youtube.com/@OxfordUniversityPhysicsSociety"
				target="_blank"
				class="c-topbar__social-button"
			>
				<img
					:src="YtImg"
				>
			</a>
			<a
				href="mailto:ouphyssoc@gmail.com"
				target="_blank"
				class="c-topbar__social-button"
			>
				<img
					:src="MailImg"
				>
			</a>
		</div>
		<button
			class="c-topbar__tab-list"
			aria-label="Open list of tabs"
			label="Open list of tabs"
			tabindex="1"
			@click="showMobileTabList = !showMobileTabList"
		>
			<img
				:src="MenuImg"
				width="40"
			>
		</button>
	</div>
	<div
		v-if="!props.hidden"
		:class="{
			'c-mobile-tab-list': true,
			'c-mobile-tab-list--show': showMobileTabList
		}"
	>
		<div class="c-topbar c-topbar--fake">
			<div class="c-topbar__title">
				<img
					class="c-topbar__logo-image"
				>
			</div>
		</div>
		<div class="c-mobile-tab-buttons">
			<RouterLink
				v-for="page in Pages"
				:key="page.name"
				:to="page.url"
				:class="{
					'c-mobile-tab-button': true,
					'c-mobile-tab-button--current': page.url == $route.fullPath
				}"
			>
				{{ page.name }}
			</RouterLink>

			<div class="c-mobile-social-buttons">
				<a
					href="https://www.instagram.com/oxfordphyssoc/"
					target="_blank"
					class="c-topbar__social-button"
				>
					<img
						:src="InstaImg"
					>
				</a>
				<a
					href="https://www.facebook.com/physsoc/"
					target="_blank"
					class="c-topbar__social-button"
				>
					<img
						:src="FbImg"
					>
				</a>
				<a
					href="https://www.youtube.com/@OxfordUniversityPhysicsSociety"
					target="_blank"
					class="c-topbar__social-button"
				>
					<img
						:src="YtImg"
					>
				</a>
				<a
					href="mailto:ouphyssoc@gmail.com"
					target="_blank"
					class="c-topbar__social-button"
				>
					<img
						:src="MailImg"
					>
				</a>
			</div>
		</div>
	</div>
	<div
		v-if="!props.hidden"
		class="c-desktop-tab-list"
	>
		<RouterLink
			v-for="page in Pages"
			:key="page.name"
			:to="page.url"
			:class="{
				'c-desktop-tab-button': true,
				'c-desktop-tab-button--current': page.url == $route.fullPath
			}"
		>
			{{ page.name }}
		</RouterLink>
	</div>
</template>

<style scoped>
button {
	backdrop-filter: none;
}

.c-topbar {
	display: grid;
	grid-template-columns: auto 1fr;
	align-items: center;
	justify-content: flex-end;
	position: fixed;
	top: 0;
	left: 0;
	z-index: 2;
	width: 100%;
	background: linear-gradient(to left, transparent, var(--colour-accent));
	/* Move the background upwards a little to make transparent effect instead of
	a solid colour at the bottom and none at the top */
	background-position-y: 20%;
	text-align: center;
	backdrop-filter: blur(3px);
	height: 100px;
	border-left: transparent solid var(--sidebar-width);
}

.c-topbar::before {
	content: "";
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	z-index: -1;
	background-color: var(--colour-background);
	opacity: 0.5;
}

.c-topbar--fake {
	position: static;
	visibility: hidden;
	width: 100vw;
	flex-shrink: 0;
}

.c-topbar__title {
	font-size: 1.5em;
	line-height: 1.2;
	font-weight: 300;
	color: #fffb;
	text-shadow: 0 0 var(--colour-accent);
	font-family: Montserrat;
	margin-left: 15px;
	text-align: left;
}

.c-topbar__title * {
	vertical-align: middle;
}

.c-topbar__logo-image {
	filter: drop-shadow(var(--colour-accent) 0 0 2px) drop-shadow(var(--colour-text) 0 0 2px);
	margin-right: 7px;
	width: 50px;
}

.c-topbar__tab-list {
	display: none;
	background-color: transparent;
	border: none;
	outline: none;

	justify-self: end;
	padding: 1.6em;
	line-height: 0;
}

.c-topbar__social-buttons {
	position: relative;
	width: 100%;
	text-align: right;
	padding-right: 20px;
}

.c-topbar__social-button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 50px;
	height: 50px;
}

.c-topbar__social-button > img {
	width: 25px;
}

.c-mobile-tab-list {
	position: fixed;
	z-index: 1;
	width: 100%;
	height: 100%;
	background-color: #0008;
	display: flex;
	flex-direction: column;
	align-items: end;

	visibility: hidden;
	transform: translateX(100%);
	opacity: 0;
	transition: transform 0.3s, visibility 0.3s, opacity 0.2s;
}

.c-mobile-tab-list--show {
	visibility: visible;
	transform: none;
	opacity: 1;
}

.c-desktop-tab-list {
	position: fixed;
	z-index: 4;
	width: var(--sidebar-width);
	height: 100%;
	left: 0;
	top: 0;
	background: linear-gradient(var(--colour-accent), var(--colour-accent) 30vh, black 250vh);
}

.c-desktop-tab-list::before {
	content: "";
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	z-index: -1;
	background: var(--colour-background);
	opacity: 0.5;
}

.c-mobile-tab-buttons {
	position: relative;
	display: flex;
	align-items: center;
	flex-direction: column;
	height: 100%;
	width: 200px;
	border-left: 3px solid var(--colour-accent);
}

.c-mobile-tab-buttons::before {
	content: "";
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	z-index: -1;
	background-color: var(--colour-accent);
	opacity: 0.8;
	filter: brightness(0.3);
}

.c-mobile-tab-button, .c-desktop-tab-button {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 90%;
	height: 50px;
	padding: 0 10px;
	border: solid var(--colour-text);
	border-width: 0 0 1px;
	margin-top: -1px;
	text-decoration: none;
	transition: all 0.1s;
}

.c-desktop-tab-button {
	margin-left: 5%;
}

.c-mobile-tab-button:hover, .c-desktop-tab-button:hover {
	background-color: var(--colour-text);
	color: var(--colour-background);
	width: 100%;
	margin-left: 0;
}

.c-mobile-tab-button--current, .c-desktop-tab-button--current {
	text-decoration: underline;
}

.c-mobile-social-buttons {
	width: 100%;
	padding-top: 10px;
	text-align: center;
}

.c-mobile-social-buttons .c-topbar__social-button {
	width: 40px;
}

@media screen and (max-width: 750px) {
	.c-topbar {
		background: linear-gradient(transparent, var(--colour-accent));
	}

	.c-topbar__title {
		width: 100%;
		text-align: left;
	}

	.c-topbar__tab-list {
		display: block;
	}

	.c-topbar__tab-buttons {
		height: 0;
		visibility: hidden;
	}

	.c-topbar__social-buttons {
		display: none;
	}

	.c-desktop-tab-list {
		display: none;
	}
}

@media screen and (max-width: 1000px) {
	.c-topbar__title {
		font-size: 1em;
	}

	.c-topbar__logo-image {
		width: 35px;
	}
}
</style>