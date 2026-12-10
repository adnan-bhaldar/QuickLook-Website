<template>
  <div class="fmt-grid">
    <div v-for="(cat, i) in cats" :key="i" class="ql-card fmt-card ql-reveal"
      :style="{ transitionDelay: i * 0.06 + 's' }">
      <div class="fmt-head">
        <div class="fmt-icon ql-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="cat.icon" />
        </div>
        <div class="fmt-name">{{ cat.name }}</div>
      </div>
      <div class="fmt-exts">
        <code v-for="e in cat.exts" :key="e">{{ e }}</code>
        <span v-if="cat.more" class="fmt-more">+{{ cat.more }} more</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useReveal } from '../composables/useReveal'
import { cats } from '../data/formats'

// Cards fade in as they scroll into view
useReveal('.ql-reveal')
</script>

<style scoped>
.fmt-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin: 1.25rem 0;
}

@media (min-width: 640px) {
  .fmt-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.fmt-card {
  padding: 18px;
}

.fmt-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 10px;
}

.fmt-icon {
  width: 38px;
  height: 38px;
  border-radius: 11px;
}

.fmt-name {
  font-weight: 600;
  font-size: 15px;
}

.fmt-exts {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.vp-doc .fmt-exts code {
  font-size: 11px;
  padding: 1px 6px;
}

.fmt-more {
  font-size: 11px;
  color: var(--vp-c-text-3);
  align-self: center;
}
</style>