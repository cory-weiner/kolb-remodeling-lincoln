<template>
  <div>
    <section class="bg-olive-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <h1 class="font-heading text-4xl md:text-5xl text-white">Our Services</h1>
        <p class="font-body text-olive-200 mt-3 max-w-2xl">Professional remodeling services for kitchens, bathrooms, and basements in Lincoln, NE.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="space-y-12">
        <div v-for="(service, i) in services" :key="service.slug" class="grid md:grid-cols-2 gap-8 items-center" :class="i % 2 === 1 ? 'md:flex-row-reverse' : ''">
          <div :class="i % 2 === 1 ? 'md:order-2' : ''">
            <h2 class="font-heading text-2xl text-gray-800">{{ service.title }}</h2>
            <p class="font-body text-gray-600 mt-3">{{ service.desc }}</p>
            <NuxtLink :to="`/services/${service.slug}`" class="btn-primary mt-5">Learn More</NuxtLink>
          </div>
          <div class="bg-olive-100 rounded-lg h-64 flex items-center justify-center" :class="i % 2 === 1 ? 'md:order-1' : ''">
            <span class="font-heading text-olive-700/30 text-8xl">{{ service.icon }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-terra-500">
      <div class="max-w-7xl mx-auto px-4 py-10 text-center">
        <h2 class="font-heading text-2xl text-white">Get Started on Your Remodel</h2>
        <p class="font-body text-terra-100 mt-2">Call (402) 489-4500 for a free estimate.</p>
        <NuxtLink to="/contact" class="inline-block font-body font-semibold text-sm bg-white text-terra-500 px-7 py-3 rounded hover:bg-gray-100 transition-colors mt-5">Contact Us</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Services',
  meta: [
    { name: 'description', content: 'Kolb Remodeling Inc. offers kitchen remodeling, bathroom remodeling, and basement finishing services in Lincoln, NE. Call (402) 489-4500.' },
  ],
})

const services = [
  { slug: 'kitchen-remodeling', title: 'Kitchen Remodeling', icon: '🍳', desc: 'The kitchen is the heart of the home — where everyone gathers to create loving memories. Our technician will work with you to make your kitchen the hot spot of all gatherings with customizable features and designs. From new cabinets and islands to flooring and lighting, we handle everything.' },
  { slug: 'bathroom-remodeling', title: 'Bathroom Remodeling', icon: '🚿', desc: 'Whether you need to renovate due to water damage or because your bathroom is outdated, Kolb Remodeling can help with a complete bathroom renovation. From tub-to-shower conversions to tile and Onyx products, we create your private oasis.' },
  { slug: 'basement-finishing', title: 'Basement Finishing', icon: '🏠', desc: 'Transform your dingy, waste-of-space basement into a cozy area you will not want to leave! Your basement can be a hub of activity for movie or game nights, family parties, and more. Finishing your basement adds square footage and value to your home.' },
]
</script>
