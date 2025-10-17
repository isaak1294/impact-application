<script setup lang="ts">
    const props = defineProps<{ allTags: string[]; activeTags: string[]; search: string }>()
    const emit = defineEmits<{ (e: 'update:activeTags', v: string[]): void; (e: 'update:search', v: string): void }>()


    function toggleTag(tag: string) {
        const set = new Set(props.activeTags)
        set.has(tag) ? set.delete(tag) : set.add(tag)
        emit('update:activeTags', [...set])
    }
</script>


<template>
    <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
        <input type="search" :value="search" placeholder="Search projects…" @input="emit('update:search', ($event.target as HTMLInputElement).value)" />
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button v-for="t in allTags" :key="t" class="chip" :style="{ outline: activeTags.includes(t) ? '2px solid var(--brand)' : 'none' }" @click="toggleTag(t)">{{ t }}</button>
        </div>
    </div>
</template>