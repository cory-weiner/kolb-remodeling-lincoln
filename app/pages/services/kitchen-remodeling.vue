<template>
  <div>
    <section class="bg-olive-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-terra-400 text-sm uppercase tracking-widest">Services</p>
        <h1 class="font-heading text-4xl md:text-5xl text-white mt-1">Kitchen Remodeling</h1>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="grid lg:grid-cols-3 gap-10">
        <div class="lg:col-span-2">
          <h2 class="font-heading text-2xl text-gray-800">Kitchen Renovations You Will Love</h2>
          <p class="font-body text-gray-600 mt-4 text-lg">If you've been thinking of renovating your kitchen, don't wait any longer. We know that sometimes getting started can be challenging with so many available materials and products. Our expert technician will be there from design to selecting the right materials until the kitchen of your dreams is completed.</p>
          <p class="font-body text-gray-600 mt-3 text-lg">With over 25 years of experience, our technician can assist you with design ideas too. From moving walls to installing custom cabinetry, we handle every aspect of your kitchen remodel.</p>

          <h3 class="font-heading text-xl text-gray-800 mt-8">What We Upgrade in Kitchens</h3>
          <ul class="mt-4 grid sm:grid-cols-2 gap-2">
            <li v-for="item in upgrades" :key="item" class="flex items-start gap-2">
              <span class="text-terra-500 font-bold mt-0.5">&#10003;</span>
              <span class="font-body text-gray-600">{{ item }}</span>
            </li>
          </ul>

          <div class="bg-olive-50 p-6 rounded-lg mt-8">
            <h3 class="font-heading text-xl text-gray-800">You Don't Have to Lift a Finger</h3>
            <p class="font-body text-gray-600 mt-2">Kolb Remodeling is thorough from beginning to end. Our techs will carefully move appliances out of the kitchen, and when the kitchen is complete, they will install and hook them back up. We want to ensure you have a stress-free experience.</p>
          </div>
        </div>

        <aside>
          <div class="bg-gray-50 p-6 rounded-lg sticky top-24">
            <h3 class="font-heading text-lg text-gray-800 mb-4">All Services</h3>
            <nav class="space-y-2">
              <NuxtLink to="/services/kitchen-remodeling" class="block font-body text-sm text-terra-500 font-semibold">Kitchen Remodeling</NuxtLink>
              <NuxtLink to="/services/bathroom-remodeling" class="block font-body text-sm text-gray-500 hover:text-terra-500">Bathroom Remodeling</NuxtLink>
              <NuxtLink to="/services/basement-finishing" class="block font-body text-sm text-gray-500 hover:text-terra-500">Basement Finishing</NuxtLink>
            </nav>
            <div class="mt-6 pt-6 border-t">
              <p class="font-body text-sm text-gray-500">Ready to start?</p>
              <a href="tel:4024894500" class="btn-primary block text-center text-xs mt-3">(402) 489-4500</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Kitchen Remodeling',
  meta: [
    { name: 'description', content: 'Expert kitchen remodeling in Lincoln, NE by Kolb Remodeling Inc. Custom designs, cabinets, islands, flooring, and more. Call (402) 489-4500 for a free estimate.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Kitchen Remodeling',
        provider: { '@type': 'HomeAndConstructionBusiness', name: 'Kolb Remodeling Inc.', telephone: '(402) 489-4500' },
        areaServed: { '@type': 'City', name: 'Lincoln, NE' },
      }),
    },
  ],
})

const upgrades = [
  'Complete design / rearrange',
  'Move / Remove walls',
  'Flooring',
  'New drywall',
  'Cabinets / Pantry / Islands',
  'Plumbing',
  'Electrical',
  'Lighting design',
  'Tile backsplashes',
  'Countertops',
]
</script>
