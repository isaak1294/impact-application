<script setup lang="ts">
    import { ref } from 'vue'
    import type { Project } from '../data/projects'
    import type { JobProfile } from '../data/profiles'
    import Modal from './Modal.vue';

    const props = defineProps<{ project: Project; profile: JobProfile }>()
    const open = ref(false)
</script>


<template>
  <article class="card">
    <div class="thumb">
      <img v-if="project.thumb" :src="project.thumb" :alt="project.title" />
      <span v-else>{{ project.title }}</span>
    </div>

    <div class="content">
      <h3>{{ project.title }}</h3>
      <p>{{ project.summary }}</p>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <span v-for="t in project.tags" :key="t" class="chip">{{ t }}</span>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <button class="btn" @click="open = true">Details</button>
        <a v-for="l in project.links || []" :key="l.href" :href="l.href" target="_blank" rel="noreferrer" class="btn btn-ghost">{{ l.label }}</a>
      </div>
    </div>
  </article>

  <Modal v-if="open" @close="open=false">
    <template #title>{{ project.title }}</template>
    <template #default>
      <p style="color:var(--muted)">{{ project.summary }}</p>
      <hr class="sep"/>
      <ul>
        <li v-for="b in project.bullets || []" :key="b">{{ b }}</li>
      </ul>
    </template>
  </Modal>
</template>