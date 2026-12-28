<script setup lang="ts">
import TopBar from "./TopBar.vue";
</script>

<template>
	<div class="c-content-card--img">
		<TopBar hidden />
		<slot />
	</div>
</template>