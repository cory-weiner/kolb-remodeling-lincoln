<template>
  <header class="bg-white border-b border-gray-100 sticky top-0 z-50">
    <nav class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
      <NuxtLink to="/" class="flex items-center gap-2">
        <div class="w-10 h-10 bg-olive-700 rounded flex items-center justify-center">
          <span class="font-heading text-white text-lg font-bold">K</span>
        </div>
        <div>
          <span class="font-heading text-olive-700 text-xl font-bold leading-tight block">Kolb Remodeling</span>
          <span class="font-body text-xs text-gray-400">Lincoln, NE</span>
        </div>
      </NuxtLink>

      <div class="hidden md:flex items-center gap-6">
        <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to" class="font-body text-sm text-gray-700 hover:text-terra-500 transition-colors">{{ link.label }}</NuxtLink>
        <a href="tel:4024894500" class="btn-primary text-xs">(402) 489-4500</a>
      </div>

      <button class="md:hidden p-2" aria-label="Open menu" @click="mobileOpen = true">
        <svg class="w-6 h-6 text-olive-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
    </nav>

    <Transition name="slide">
      <div v-if="mobileOpen" class="fixed inset-0 z-50 bg-white md:hidden overflow-y-auto">
        <div class="flex items-center justify-between px-4 py-4 border-b">
          <span class="font-heading text-olive-700 text-xl font-bold">Kolb Remodeling</span>
          <button aria-label="Close menu" @click="mobileOpen = false">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div class="px-4 py-6 space-y-4">
          <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to" class="block font-body text-lg text-gray-800" @click="mobileOpen = false">{{ link.label }}</NuxtLink>
          <a href="tel:4024894500" class="btn-primary block text-center mt-4">(402) 489-4500</a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)

const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/services/kitchen-remodeling', label: 'Kitchens' },
  { to: '/services/bathroom-remodeling', label: 'Bathrooms' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
</script>

<style scoped>
.slide-enter-active, .slide-leave-active { transition: transform 0.3s ease; }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }
</style>
