<script setup lang="ts">
import Heading from "@/components/Heading.vue";

import Photo404 from "@/assets/backgrounds/background-404.png";
</script>

<template>
	<Heading
		:style="{
			backgroundImage: `url('${Photo404}')`,
			minHeight: 'calc(60px + 25vh)',
			backgroundSize: 'auto 100%',
		}"
	/>
	<div class="c-content-card">
		<h1>404 Page not found</h1>
		<h1>Just like experimental evidence for String Theory</h1>
	</div>
</template>