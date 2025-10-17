<script setup lang="ts">
import type { Profile } from '../data/profile'
import SkillChips from './SkillChips.vue'

const props = defineProps<{ profile: Profile }>()
</script>

<template>
  <div class="resume">
    <h4>Role Focus</h4>
    <p style="margin:0; color:var(--muted)">{{ profile.intro }}</p>

    <h4 v-if="profile.skills">Key Skills</h4>
    <SkillChips :items="profile.skills" />

    <h4 v-if="profile.resumeBullets">Highlights</h4>
    <ul>
      <li v-for="b in profile.resumeBullets || []" :key="b">{{ b }}</li>
    </ul>
  </div>
</template>
