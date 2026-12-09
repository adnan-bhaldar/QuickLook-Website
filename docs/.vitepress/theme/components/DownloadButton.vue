<template>
  <!-- A real link, so it still works if JavaScript has not loaded yet. -->
  <a href="https://github.com/QL-Win/QuickLook/releases" @click.prevent="downloadLatestMsi">
    <slot />
  </a>
</template>

<script setup lang="ts">
import { useRelease } from '../composables/useRelease'

const { downloadLatestMsi } = useRelease()
</script>
