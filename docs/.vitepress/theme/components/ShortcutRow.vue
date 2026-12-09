<template>
  <div class="shortcuts-grid">
    <div
      v-for="(s, i) in shortcuts"
      :key="i"
      class="shortcut-row ql-reveal"
      :style="{ transitionDelay: i * 0.04 + 's' }"
    >
      <span class="action">{{ s.action }}</span>
      <span class="ql-key cap">{{ s.key }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { onMounted } from "vue";
  const shortcuts = [
    { action: "Toggle preview", key: "Space" },
    { action: "Close preview", key: "Esc" },
    { action: "Full screen", key: "F11" },
    { action: "Open with default app", key: "Enter" },
    { action: "Zoom in", key: "Scroll Up" },
    { action: "Zoom out", key: "Scroll Down" },
    { action: "Reset zoom", key: "Ctrl 0" },
    { action: "Navigate images", key: "← →" },
    { action: "Next page (PDF)", key: "↓ / PgDn" },
    { action: "Previous page", key: "↑ / PgUp" },
  ];
  onMounted(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".ql-reveal").forEach((el) => obs.observe(el));
  });
</script>

<style scoped>
.shortcuts-grid { display: grid; grid-template-columns: 1fr; gap: 10px; margin: 1.25rem 0; }
@media (min-width: 540px) { .shortcuts-grid { grid-template-columns: repeat(2, 1fr); } }
.shortcut-row {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 11px 14px 13px 20px; border-radius: 15px; background: var(--ql-card);
  box-shadow: inset 0 0 0 1px var(--ql-line);
}
.action { font-size: 14px; color: var(--vp-c-text-2); }
.cap { min-height: 32px; padding: 0 13px; border-radius: 9px; font-size: 12.5px; transition: transform 0.15s, box-shadow 0.15s; }
.shortcut-row:hover .cap { transform: translateY(3px); box-shadow: inset 0 0 0 1px var(--vp-c-brand-1), 0 2px 0 rgba(0, 20, 50, 0.22); }
</style>
