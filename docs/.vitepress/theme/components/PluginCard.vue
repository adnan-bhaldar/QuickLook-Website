<template>
  <div class="plugins-grid">
    <a v-for="p in plugins" :key="p.name" :href="p.url" target="_blank" class="ql-card plugin-card ql-reveal"
      :style="{ transitionDelay: p.delay }">
      <div class="p-icon ql-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="p.icon" />
      </div>
      <div class="p-body">
        <div class="p-name">{{ p.name }}</div>
        <div class="p-author">by {{ p.author }}</div>
        <p class="p-desc">{{ p.desc }}</p>
        <div class="p-exts">
          <code v-for="e in p.exts" :key="e">{{ e }}</code>
        </div>
      </div>
    </a>
  </div>
</template>

<script setup lang="ts">
import { useReveal } from '../composables/useReveal'
import { plugins } from '../data/plugins'

// Cards fade in as they scroll into view
useReveal('.ql-reveal', 0.08)
</script>

<style scoped>
.plugins-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  margin: 1.25rem 0;
}

@media (min-width: 540px) {
  .plugins-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.vp-doc .plugin-card {
  display: block;
  padding: 20px;
  color: inherit;
  font-weight: 400;
}

.p-icon {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  margin-bottom: 14px;
}

.p-icon svg {
  width: 20px;
  height: 20px;
}

.p-name {
  font-weight: 600;
  font-size: 15px;
  color: var(--vp-c-text-1);
}

.p-author {
  font-size: 12px;
  color: var(--vp-c-text-3);
  margin-bottom: 8px;
}

.vp-doc .p-desc {
  font-size: 13.5px;
  line-height: 1.6;
  margin: 0 0 12px;
}

.p-exts {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.vp-doc .p-exts code {
  font-size: 11px;
  padding: 1px 6px;
}
</style>
