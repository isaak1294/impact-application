<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import FiltersBar from './components/FiltersBar.vue'
import ProjectGrid from './components/ProjectGrid.vue'
import ResumePanel from './components/ResumePanel.vue'
import { projects } from './data/projects'
import { PROFILE } from './data/profile'

const search = ref('')
const activeTags = ref<string[]>([])

const items = computed(() => {
  const q = search.value.trim().toLowerCase()
  return projects
    .map(p => {
      const textHit = q
        ? (p.title + ' ' + p.summary + ' ' + p.tags.join(' ')).toLowerCase().includes(q) ? 1 : 0
        : 1
      const tagBoost = p.tags.reduce((acc, t) => acc + (PROFILE.tagWeights?.[t] ?? 0), 0)
      const must = PROFILE.requiredTags?.every(t => p.tags.includes(t)) ?? true
      const filterHit = activeTags.value.every(t => p.tags.includes(t))
      const score = (p.featured ? 2 : 0) + tagBoost + (p.impact ?? 0)
      return { p, order: p.order ?? Infinity, score, show: must && filterHit && !!textHit }
    })
    .filter(x => x.show)
    .sort((a, b) => (a.order - b.order) || (b.score - a.score) || a.p.title.localeCompare(b.p.title))
    .map(x => x.p)
})


onMounted(() => {
  document.title = PROFILE.pageTitle ?? 'Portfolio'
})
</script>

<template>
  <div class="container">
    <!-- Header: Impact.com specific -->
    <header class="header">
      <div class="brand" style="display:flex; align-items:center; gap:10px;">
        <span>Impact.com — Isaak's Portfolio</span>
      </div>
      <nav style="display:flex; align-items:center; gap:12px;">
        <a href="#projects">Projects</a>
        <a href="#highlights">Highlights</a>
        <a class="btn btn-primary" :href="PROFILE.cta?.link" v-if="PROFILE.cta">
          {{ PROFILE.cta.label }}
        </a>
      </nav>
    </header>

    <!-- Intro / Filters -->
    <section class="panel" style="padding:16px; display:grid; gap:12px; margin-top:16px;">
      <p style="margin:0; color:var(--muted)">{{ PROFILE.intro }}</p>
      <FiltersBar
        :all-tags="Array.from(new Set(projects.flatMap(p=>p.tags))).sort()"
        v-model:activeTags="activeTags"
        v-model:search="search"
      />
    </section>

    <!-- Highlights -->
    <section id="highlights" class="panel" style="margin-top:16px;">
      <ResumePanel :profile="PROFILE" />
    </section>

    <!-- Projects -->
    <section id="projects" class="panel" style="margin-top:16px;">
      <ProjectGrid :items="items" :profile="PROFILE" />
    </section>

    <footer style="opacity:.7; text-align:center; padding:24px;">
      <small>© {{ new Date().getFullYear() }} Isaak Wiebe · Application: Impact.com</small>
    </footer>
  </div>
</template>
