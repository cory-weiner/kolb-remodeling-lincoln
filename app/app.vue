<template>
  <div class="min-h-screen flex flex-col">
    <SiteHeader />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (title) =>
    title ? `${title} | Kolb Remodeling Inc.` : 'Kolb Remodeling Inc. | Lincoln, NE Kitchen & Bathroom Remodeling',
})
</script>
