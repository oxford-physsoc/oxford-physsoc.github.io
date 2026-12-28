<script setup lang="ts">
import Heading from "@/components/Heading.vue";

import Photo404 from "@/assets/backgrounds/background-404.png";
</script>

<template>
	<Heading
		:style="{
			backgroundImage: `url('${Photo404}')`,
			minHeight: '20vw',
		}"
	/>
	<div class="c-content-card">
		<span>404 Page not found</span>
		<span>Just like experimental evidence for String Theory</span>
	</div>
</template>