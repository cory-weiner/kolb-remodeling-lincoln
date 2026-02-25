<template>
  <div>
    <section class="bg-olive-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-terra-400 text-sm uppercase tracking-widest">Services</p>
        <h1 class="font-heading text-4xl md:text-5xl text-white mt-1">Bathroom Remodeling</h1>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="grid lg:grid-cols-3 gap-10">
        <div class="lg:col-span-2">
          <h2 class="font-heading text-2xl text-gray-800">Obtain Your Ideal Bathroom Today</h2>
          <p class="font-body text-gray-600 mt-4 text-lg">Whether you need to renovate due to water damage or simply because your bathroom is outdated, Kolb Remodeling can help you with a complete bathroom renovation.</p>
          <p class="font-body text-gray-600 mt-3 text-lg">The bathroom is the most visited room in a house. Some people use it as a place of sanctuary where they can get alone time. For this reason, your bathroom should be comfortable and relaxing. Our technician sets out to help you create a bathroom where you can wash your worries away.</p>
          <p class="font-body text-gray-600 mt-3 text-lg">Once your initial meeting is completed and materials selected, our technician and his team will aim to finish the project in less than a month. In no time, you will have your brand-new luxurious bathroom to show off!</p>

          <h3 class="font-heading text-xl text-gray-800 mt-8">Tub to Shower Conversion</h3>
          <p class="font-body text-gray-600 mt-3">Tired of your bathtub? Want to update for peace of mind for an elderly parent? Our technician has over 25 years of experience converting tubs to showers. A tub-to-shower conversion is a hassle-free renovation. He will rip out the tub and replace it with a sleek walk-in shower giving you the perfect space to relax.</p>

          <div class="grid sm:grid-cols-2 gap-6 mt-8">
            <div class="bg-olive-50 p-5 rounded-lg">
              <h4 class="font-heading text-lg text-gray-800">Tile</h4>
              <p class="font-body text-sm text-gray-600 mt-2">Custom tile work for floors, walls, and showers. Wide selection of ceramic, porcelain, and natural stone options.</p>
            </div>
            <div class="bg-olive-50 p-5 rounded-lg">
              <h4 class="font-heading text-lg text-gray-800">Onyx Products</h4>
              <p class="font-body text-sm text-gray-600 mt-2">Premium Onyx Collection shower and bath products — durable, low-maintenance, and beautiful solid surface solutions.</p>
            </div>
          </div>
        </div>

        <aside>
          <div class="bg-gray-50 p-6 rounded-lg sticky top-24">
            <h3 class="font-heading text-lg text-gray-800 mb-4">All Services</h3>
            <nav class="space-y-2">
              <NuxtLink to="/services/kitchen-remodeling" class="block font-body text-sm text-gray-500 hover:text-terra-500">Kitchen Remodeling</NuxtLink>
              <NuxtLink to="/services/bathroom-remodeling" class="block font-body text-sm text-terra-500 font-semibold">Bathroom Remodeling</NuxtLink>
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
  title: 'Bathroom Remodeling',
  meta: [
    { name: 'description', content: 'Complete bathroom remodeling in Lincoln, NE including tub-to-shower conversions, tile, and Onyx products. Call Kolb Remodeling at (402) 489-4500.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Bathroom Remodeling',
        provider: { '@type': 'HomeAndConstructionBusiness', name: 'Kolb Remodeling Inc.', telephone: '(402) 489-4500' },
        areaServed: { '@type': 'City', name: 'Lincoln, NE' },
      }),
    },
  ],
})
</script>
