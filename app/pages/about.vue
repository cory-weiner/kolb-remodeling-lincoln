<template>
  <div>
    <section class="bg-olive-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <h1 class="font-heading text-4xl md:text-5xl text-white">About Kolb Remodeling</h1>
        <p class="font-body text-olive-200 mt-3 max-w-2xl">Over 25 years of honest, quality remodeling service in Lincoln, Nebraska.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="max-w-3xl">
        <h2 class="section-heading">Meet Steve</h2>
        <p class="font-body text-gray-600 mt-4 text-lg">Steve from Kolb Remodeling has been serving residents in Lincoln, Nebraska, and the surrounding areas for more than 25 years. He works personally with each client for a customized experience and excellent results.</p>
        <p class="font-body text-gray-600 mt-3 text-lg">From traditional to modern designs, Steve creates spaces that transform your home. Whether you're looking to add an island, completely renovate your bathroom and kitchen, or finish a basement, Steve will have a solution for your needs.</p>
        <p class="font-body text-gray-600 mt-3 text-lg">Honesty, positive customer relations, and providing the highest quality workmanship is always our priority. From creating a custom design for your home to finding the perfect bathroom or kitchen fixture, we have the experience to go the extra mile for our customers.</p>
      </div>
    </section>

    <section class="bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 py-14">
        <h2 class="section-heading text-center">Why Choose Kolb Remodeling</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          <div v-for="reason in reasons" :key="reason.title" class="bg-white p-6 rounded-lg text-center">
            <div class="w-12 h-12 bg-terra-500 rounded-full mx-auto flex items-center justify-center">
              <span class="text-white font-bold text-lg">{{ reason.icon }}</span>
            </div>
            <h3 class="font-heading text-lg text-gray-800 mt-4">{{ reason.title }}</h3>
            <p class="font-body text-sm text-gray-500 mt-2">{{ reason.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14 text-center">
      <h2 class="section-heading">Ready to Start Your Project?</h2>
      <p class="section-subheading mx-auto text-center">Call Steve today for a free estimate on your remodeling project.</p>
      <NuxtLink to="/contact" class="btn-primary mt-6">Contact Us</NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'About Us',
  meta: [
    { name: 'description', content: 'Learn about Kolb Remodeling Inc. — owner-operated kitchen, bathroom, and basement remodeling in Lincoln, NE with over 25 years of experience.' },
  ],
})

const reasons = [
  { icon: '✓', title: 'Owner-Operated', desc: 'Steve works directly with you from design to completion.' },
  { icon: '✓', title: '25+ Years', desc: 'Decades of remodeling expertise in Lincoln, Nebraska.' },
  { icon: '✓', title: 'Licensed & Insured', desc: 'Fully licensed, bonded, and insured for your protection.' },
  { icon: '✓', title: 'BBB Accredited', desc: 'Recognized for our commitment to quality and customer service.' },
]
</script>
