<script setup lang="ts">
const props = defineProps<{ items?: string[] }>()
</script>


<template>
<div style="display:flex; gap:8px; flex-wrap:wrap;">
<span v-for="s in items || []" :key="s" class="chip">{{ s }}</span>
</div>
</template>