<script setup lang="ts">
import { ref } from "vue";

import App from "@/components/App.vue";

import BackroundImage from "@/assets/backgrounds/background-termcard.png";

import MT26 from "./26-27/MT26.vue";

const termSelection = {
	MT26,
};

type term = keyof typeof termSelection | "";
const selectedTerm = ref<term>("");
</script>

<template>
	<App
		:background-properties="{
			'backgroundImg': BackroundImage,
			'height': '0'
		}"
	>
		<template #first-slot>
			<h1>Archive</h1>
		</template>
		<div
			class="c-content-card"
			style="margin: 20px 0;"
		>
			Select a term you'd like to view:
			<select v-model="selectedTerm">
				<option
					v-for="(_, key) in termSelection"
					:key="key"
				>
					{{ key }}
				</option>
			</select>
		</div>
		<component
			:is="termSelection[selectedTerm]"
			v-if="selectedTerm"
		/>
		<div
			v-else
			class="c-content-card"
			style="font-family: 'Courier New', Courier, monospace"
		>
			<span>
				=========================================<br>
				| |q| |q| | |q| |g| | |c| |n| | |a| |l| |<br>
				| |f| |c| | |e| |s| | |m| |p| | |c| |h| |<br>
				| |t| |d| | |d| |r| | |p| |p| | |p| |c| |<br>
				=========================================
			</span>
			<span>
				=========================================<br>
				| |q| |k| | |p| |r| | |u| |l| | |x| |o| |<br>
				| |f| |d| | |q| |c| | |z| |j| | |h| |v| |<br>
				| |a| |e| | |t| |b| | |s| |w| | |i| |y| |<br>
				=========================================
			</span>
		</div>
	</App>
</template>

<style scoped>

</style>