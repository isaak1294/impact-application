<script setup lang="ts">
    import type { Project } from '../data/projects'
    import type { JobProfile } from '../data/profiles'
    import ProjectCard from './ProjectCard.vue';


    const props = defineProps<{ items: Project[]; profile: JobProfile }>()
</script>


<template>
    <div style="padding:16px;">
        <div class="grid grid-cols-2 grid-cols-3">
            <ProjectCard v-for="p in items" :key="p.id" :project="p" :profile="profile" />
        </div>
    </div>
</template>