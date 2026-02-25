<template>
  <div>
    <!-- Hero -->
    <section class="bg-olive-700 relative">
      <div class="max-w-7xl mx-auto px-4 py-14 md:py-20">
        <p class="font-body text-terra-400 text-sm uppercase tracking-widest">Lincoln, Nebraska</p>
        <h1 class="font-heading text-4xl md:text-5xl lg:text-6xl text-white mt-2 max-w-2xl">Expert Home Remodeling Services</h1>
        <p class="font-body text-olive-200 mt-4 max-w-xl text-lg">Over 25 years of kitchen, bathroom, and basement remodeling excellence. Owner Steve works personally with each client for a customized experience.</p>
        <div class="flex flex-wrap gap-4 mt-7">
          <NuxtLink to="/contact" class="btn-primary">Get a Free Quote</NuxtLink>
          <a href="tel:4024894500" class="btn-secondary border-white text-white hover:bg-white hover:text-olive-700 rounded">(402) 489-4500</a>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="max-w-7xl mx-auto px-4 py-14">
      <p class="font-body text-terra-500 text-sm uppercase tracking-widest text-center">What We Do</p>
      <h2 class="section-heading text-center mt-2">Our Remodeling Services</h2>
      <div class="grid md:grid-cols-3 gap-8 mt-10">
        <NuxtLink v-for="service in services" :key="service.slug" :to="`/services/${service.slug}`" class="group border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
          <div class="h-48 bg-olive-100 flex items-center justify-center">
            <span class="font-heading text-olive-700 text-6xl">{{ service.icon }}</span>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl text-gray-800 group-hover:text-terra-500 transition-colors">{{ service.title }}</h3>
            <p class="font-body text-sm text-gray-500 mt-2">{{ service.desc }}</p>
            <span class="font-body text-terra-500 text-sm font-semibold mt-3 inline-block">Learn More &rarr;</span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- About Teaser -->
    <section class="bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 py-14">
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p class="font-body text-terra-500 text-sm uppercase tracking-widest">About Kolb Remodeling</p>
            <h2 class="section-heading mt-2">Give Your Home a Fresh Look</h2>
            <p class="font-body text-gray-600 mt-4">Tackling a remodeling job on your own can be daunting. Steve from Kolb Remodeling will step in and provide professional kitchen, bathroom, and basement finishing services that will modernize your space and add value to your home.</p>
            <p class="font-body text-gray-600 mt-3">From traditional to modern, Steve's designs will create spaces that fill a void in your home. Whether you're looking to add an island, completely renovate your bathroom and kitchen, or finish a basement, Steve will have a solution for your needs.</p>
            <NuxtLink to="/about" class="btn-primary mt-6">About Us</NuxtLink>
          </div>
          <div class="bg-white p-8 rounded-lg shadow-sm">
            <div class="space-y-5">
              <div v-for="stat in stats" :key="stat.label" class="flex items-center gap-4">
                <div class="w-14 h-14 bg-terra-500 rounded flex items-center justify-center shrink-0">
                  <span class="font-heading text-white text-xl font-bold">{{ stat.icon }}</span>
                </div>
                <div>
                  <p class="font-heading text-gray-800 font-bold">{{ stat.value }}</p>
                  <p class="font-body text-sm text-gray-500">{{ stat.label }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="max-w-7xl mx-auto px-4 py-14">
      <h2 class="section-heading text-center">What Our Clients Say</h2>
      <p class="section-subheading text-center mx-auto">Honesty, positive customer relations, and the highest quality workmanship is always our priority.</p>
    </section>

    <!-- CTA -->
    <section class="bg-terra-500">
      <div class="max-w-7xl mx-auto px-4 py-12 text-center">
        <h2 class="font-heading text-3xl text-white">Ready to Transform Your Home?</h2>
        <p class="font-body text-terra-100 mt-2 max-w-lg mx-auto">Contact Kolb Remodeling for a free estimate on your kitchen, bathroom, or basement project.</p>
        <div class="flex justify-center gap-4 mt-6">
          <NuxtLink to="/contact" class="inline-block font-body font-semibold text-sm bg-white text-terra-500 px-7 py-3 rounded hover:bg-gray-100 transition-colors">Get a Free Estimate</NuxtLink>
          <a href="tel:4024894500" class="inline-block font-body font-semibold text-sm border-2 border-white text-white px-7 py-3 rounded hover:bg-white hover:text-terra-500 transition-colors">(402) 489-4500</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Kitchen & Bathroom Remodeling in Lincoln, NE',
  meta: [
    { name: 'description', content: 'Kolb Remodeling Inc. provides expert kitchen, bathroom, and basement remodeling services in Lincoln, Nebraska. Over 25 years of experience. Call (402) 489-4500 for a free estimate.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HomeAndConstructionBusiness',
        name: 'Kolb Remodeling Inc.',
        telephone: '(402) 489-4500',
        email: 'kolbremodeling@gmail.com',
        address: { '@type': 'PostalAddress', addressLocality: 'Lincoln', addressRegion: 'NE' },
        description: 'Expert kitchen, bathroom, and basement remodeling services in Lincoln, Nebraska for over 25 years.',
        openingHours: 'Mo-Fr 08:00-17:00',
      }),
    },
  ],
})

const services = [
  { slug: 'kitchen-remodeling', title: 'Kitchen Remodeling', desc: 'Complete kitchen renovations from design to materials selection to finished installation.', icon: '🍳' },
  { slug: 'bathroom-remodeling', title: 'Bathroom Remodeling', desc: 'Full bathroom renovations including tub-to-shower conversions, tile, and Onyx products.', icon: '🚿' },
  { slug: 'basement-finishing', title: 'Basement Finishing', desc: 'Transform your basement into a cozy living space that adds square footage and value.', icon: '🏠' },
]

const stats = [
  { icon: '25+', value: 'Years of Experience', label: 'Serving Lincoln and surrounding areas' },
  { icon: '⭐', value: 'BBB Accredited', label: 'Trusted and highly rated' },
  { icon: '🔧', value: 'Owner-Operated', label: 'Steve works with every client personally' },
]
</script>
