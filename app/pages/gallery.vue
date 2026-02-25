<template>
  <div>
    <section class="bg-olive-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <h1 class="font-heading text-4xl md:text-5xl text-white">Our Work</h1>
        <p class="font-body text-olive-200 mt-3">Professional workmanship across kitchens, bathrooms, and basements.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="flex flex-wrap gap-3 justify-center mb-10">
        <button v-for="cat in categories" :key="cat" class="font-body text-sm px-4 py-2 rounded transition-colors" :class="activeCategory === cat ? 'bg-terra-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'" @click="activeCategory = cat">{{ cat }}</button>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="project in filteredProjects" :key="project.title" class="bg-gray-100 rounded-lg overflow-hidden group">
          <div class="h-56 bg-olive-100 flex items-center justify-center">
            <span class="font-heading text-olive-700/20 text-4xl">{{ project.category }}</span>
          </div>
          <div class="p-4">
            <h3 class="font-heading text-gray-800">{{ project.title }}</h3>
            <p class="font-body text-sm text-gray-500 mt-1">{{ project.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-terra-500">
      <div class="max-w-7xl mx-auto px-4 py-10 text-center">
        <h2 class="font-heading text-2xl text-white">Ready to Get Your Project Underway?</h2>
        <p class="font-body text-terra-100 mt-2">Call (402) 489-4500 for a free estimate.</p>
        <NuxtLink to="/contact" class="inline-block font-body font-semibold text-sm bg-white text-terra-500 px-7 py-3 rounded hover:bg-gray-100 transition-colors mt-5">Contact Us</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Gallery',
  meta: [
    { name: 'description', content: 'Browse our portfolio of kitchen remodeling, bathroom remodeling, and basement finishing projects in Lincoln, NE by Kolb Remodeling Inc.' },
  ],
})

const categories = ['All', 'Kitchen', 'Bathroom', 'Basement']
const activeCategory = ref('All')

const projects = [
  { title: 'Modern White Kitchen', desc: 'Complete kitchen renovation with custom island and quartz countertops.', category: 'Kitchen' },
  { title: 'Farmhouse Kitchen', desc: 'Rustic charm with modern functionality — shaker cabinets and farmhouse sink.', category: 'Kitchen' },
  { title: 'Open Concept Kitchen', desc: 'Wall removal to create open-plan living with new lighting design.', category: 'Kitchen' },
  { title: 'Kitchen Island Addition', desc: 'Custom island with storage, electrical outlets, and seating area.', category: 'Kitchen' },
  { title: 'Walk-In Shower Conversion', desc: 'Tub-to-shower conversion with custom tile work and glass enclosure.', category: 'Bathroom' },
  { title: 'Master Bath Renovation', desc: 'Complete master bathroom overhaul with dual vanities and heated flooring.', category: 'Bathroom' },
  { title: 'Guest Bathroom Update', desc: 'Modern update with new tile, vanity, and Onyx shower surround.', category: 'Bathroom' },
  { title: 'Onyx Shower System', desc: 'Premium Onyx Collection shower walls with built-in niches.', category: 'Bathroom' },
  { title: 'Basement Entertainment Room', desc: 'Full basement finish with entertainment area and wet bar.', category: 'Basement' },
  { title: 'Basement Home Office', desc: 'Dedicated workspace with custom built-ins and proper lighting.', category: 'Basement' },
]

const filteredProjects = computed(() =>
  activeCategory.value === 'All' ? projects : projects.filter((p) => p.category === activeCategory.value)
)
</script>
