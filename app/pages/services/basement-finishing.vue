<template>
  <div>
    <section class="bg-olive-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-terra-400 text-sm uppercase tracking-widest">Services</p>
        <h1 class="font-heading text-4xl md:text-5xl text-white mt-1">Basement Finishing</h1>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="grid lg:grid-cols-3 gap-10">
        <div class="lg:col-span-2">
          <h2 class="font-heading text-2xl text-gray-800">Transform Your Basement</h2>
          <p class="font-body text-gray-600 mt-4 text-lg">Transform your dingy, waste-of-space basement into a cozy area you will not want to leave! Your basement can be a hub of activity for movie or game nights, family parties, and anything else you can imagine.</p>
          <p class="font-body text-gray-600 mt-3 text-lg">Not only does finishing your basement add square footage to your home — it adds value. Kolb Remodeling's basement remodeling skills can create a living space that will cater to your every need.</p>

          <h3 class="font-heading text-xl text-gray-800 mt-8">What We Can Create</h3>
          <ul class="mt-4 grid sm:grid-cols-2 gap-2">
            <li v-for="item in features" :key="item" class="flex items-start gap-2">
              <span class="text-terra-500 font-bold mt-0.5">&#10003;</span>
              <span class="font-body text-gray-600">{{ item }}</span>
            </li>
          </ul>
        </div>

        <aside>
          <div class="bg-gray-50 p-6 rounded-lg sticky top-24">
            <h3 class="font-heading text-lg text-gray-800 mb-4">All Services</h3>
            <nav class="space-y-2">
              <NuxtLink to="/services/kitchen-remodeling" class="block font-body text-sm text-gray-500 hover:text-terra-500">Kitchen Remodeling</NuxtLink>
              <NuxtLink to="/services/bathroom-remodeling" class="block font-body text-sm text-gray-500 hover:text-terra-500">Bathroom Remodeling</NuxtLink>
              <NuxtLink to="/services/basement-finishing" class="block font-body text-sm text-terra-500 font-semibold">Basement Finishing</NuxtLink>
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
  title: 'Basement Finishing',
  meta: [
    { name: 'description', content: 'Professional basement finishing services in Lincoln, NE. Add living space and value to your home with Kolb Remodeling. Call (402) 489-4500.' },
  ],
})

const features = [
  'Entertainment rooms',
  'Home theaters',
  'Game rooms',
  'Home offices',
  'Guest bedrooms',
  'Wet bars',
  'Exercise rooms',
  'Laundry rooms',
]
</script>
