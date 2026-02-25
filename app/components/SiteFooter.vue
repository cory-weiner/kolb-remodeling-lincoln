<template>
  <footer class="bg-olive-700 text-gray-300">
    <div class="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
      <div>
        <p class="font-heading text-white text-xl font-bold">Kolb Remodeling</p>
        <p class="font-body text-sm text-olive-200 mt-1">Inc.</p>
        <p class="font-body text-sm mt-3">Over 25 years of expert remodeling in Lincoln, Nebraska.</p>
        <p class="font-body text-xs text-olive-300 mt-2">Licensed | Bonded | Insured</p>
      </div>
      <div>
        <p class="font-body text-white font-semibold text-sm uppercase tracking-wider mb-3">Services</p>
        <ul class="space-y-1">
          <li><NuxtLink to="/services/kitchen-remodeling" class="font-body text-sm hover:text-white transition-colors">Kitchen Remodeling</NuxtLink></li>
          <li><NuxtLink to="/services/bathroom-remodeling" class="font-body text-sm hover:text-white transition-colors">Bathroom Remodeling</NuxtLink></li>
          <li><NuxtLink to="/services/basement-finishing" class="font-body text-sm hover:text-white transition-colors">Basement Finishing</NuxtLink></li>
        </ul>
      </div>
      <div>
        <p class="font-body text-white font-semibold text-sm uppercase tracking-wider mb-3">Contact</p>
        <p class="font-body text-sm"><a href="tel:4024894500" class="hover:text-white transition-colors">(402) 489-4500</a></p>
        <p class="font-body text-sm mt-1"><a href="mailto:kolbremodeling@gmail.com" class="hover:text-white transition-colors">kolbremodeling@gmail.com</a></p>
        <p class="font-body text-sm mt-1">Lincoln, NE</p>
      </div>
      <div>
        <p class="font-body text-white font-semibold text-sm uppercase tracking-wider mb-3">Hours</p>
        <p class="font-body text-sm">Monday - Friday: 8:00am - 5:00pm</p>
        <p class="font-body text-sm">Saturday - Sunday: Closed</p>
      </div>
    </div>
    <div class="border-t border-olive-600">
      <div class="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p class="font-body text-xs text-olive-400">&copy; {{ new Date().getFullYear() }} Kolb Remodeling Inc. All rights reserved.</p>
        <NuxtLink to="/privacy-policy" class="font-body text-xs text-olive-400 hover:text-white">Privacy Policy</NuxtLink>
      </div>
    </div>
  </footer>
</template>
