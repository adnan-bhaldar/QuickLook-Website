<template>
  <div class="feature-grid">
    <div class="ql-card feat-card ql-reveal" v-for="(f, i) in features" :key="i"
      :style="{ transitionDelay: i * 0.07 + 's' }">
      <div class="feat-icon ql-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="f.icon" />
      </div>
      <h3 class="feat-title">{{ f.title }}</h3>
      <p class="feat-desc">{{ f.desc }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useReveal } from '../composables/useReveal'
import { features } from '../data/features'

// Cards fade in as they scroll into view
useReveal('.ql-reveal')
</script>

<style scoped>
.feature-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  margin: 1.5rem 0;
}

@media (min-width: 540px) {
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 900px) {
  .feature-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.feat-card {
  padding: 20px;
}

.feat-icon {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  margin-bottom: 14px;
}

.feat-icon svg {
  width: 20px;
  height: 20px;
}

.vp-doc .feat-title {
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 4px;
}

.vp-doc .feat-desc {
  font-size: 13.5px;
  line-height: 1.6;
  margin: 0;
}
</style>
