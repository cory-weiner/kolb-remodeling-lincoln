<template>
  <div>
    <section class="bg-olive-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-terra-400 text-sm uppercase tracking-widest">Website Redesign Proposal</p>
        <h1 class="font-heading text-4xl md:text-5xl text-white mt-1">Kolb Remodeling Inc.</h1>
        <p class="font-body text-olive-200 mt-3 max-w-2xl">A comprehensive analysis showing how a modern redesign improves performance, best practices, search visibility, and user experience.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <h2 class="section-heading text-center">Lighthouse Score Comparison</h2>
      <p class="section-subheading text-center mx-auto">Google Lighthouse measures web page quality. Higher scores = better experience and search rankings.</p>
      <div class="grid md:grid-cols-4 gap-6 mt-10">
        <div v-for="metric in scoreComparison" :key="metric.label" class="text-center border border-gray-100 rounded-lg p-6">
          <p class="font-heading text-lg text-gray-500 mb-4">{{ metric.label }}</p>
          <div class="flex items-center justify-center gap-4">
            <div>
              <p class="font-heading text-4xl" :class="getScoreColor(metric.old)">{{ metric.old }}</p>
              <p class="font-body text-xs text-gray-400 mt-1">Old Site</p>
            </div>
            <span class="font-heading text-2xl text-gray-300">&rarr;</span>
            <div>
              <p class="font-heading text-4xl" :class="getScoreColor(metric.new)">{{ metric.new }}</p>
              <p class="font-body text-xs text-gray-400 mt-1">New Site</p>
            </div>
          </div>
          <p class="font-body text-sm font-semibold mt-3" :class="metric.new > metric.old ? 'text-green-600' : 'text-gray-400'">
            {{ metric.new > metric.old ? `+${metric.new - metric.old} points` : 'Maintained' }}
          </p>
        </div>
      </div>
    </section>

    <section class="bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 py-14">
        <h2 class="section-heading text-center">Performance Metrics</h2>
        <div class="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
          <div v-for="metric in perfMetrics" :key="metric.label" class="bg-white p-5 rounded-lg text-center">
            <p class="font-body text-sm text-gray-500">{{ metric.label }}</p>
            <p class="font-heading text-lg text-red-500 mt-2 line-through">{{ metric.old }}</p>
            <p class="font-heading text-2xl text-green-600">{{ metric.new }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <h2 class="section-heading text-center">Issues Identified & Resolved</h2>
      <div class="grid md:grid-cols-2 gap-8 mt-10">
        <div v-for="category in issueCategories" :key="category.title">
          <h3 class="font-heading text-2xl text-gray-800 mb-4">{{ category.title }}</h3>
          <ul class="space-y-3">
            <li v-for="issue in category.issues" :key="issue.problem" class="bg-gray-50 p-4 rounded-lg">
              <p class="font-body text-sm font-semibold text-red-600">{{ issue.problem }}</p>
              <p class="font-body text-sm text-green-700 mt-1">{{ issue.fix }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="bg-olive-700">
      <div class="max-w-7xl mx-auto px-4 py-14">
        <h2 class="font-heading text-3xl text-white text-center">What's New</h2>
        <div class="grid md:grid-cols-3 gap-6 mt-10">
          <div v-for="feature in features" :key="feature.title" class="bg-white/5 p-6 rounded-lg">
            <h3 class="font-heading text-xl text-terra-400">{{ feature.title }}</h3>
            <p class="font-body text-sm text-olive-200 mt-2">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14 text-center">
      <h2 class="section-heading">Ready to Launch Your New Website?</h2>
      <NuxtLink to="/contact" class="btn-primary mt-6">Let's Get Started</NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Website Redesign Proposal',
  meta: [
    { name: 'description', content: 'Website redesign proposal for Kolb Remodeling Inc.' },
    { name: 'robots', content: 'noindex, nofollow' },
  ],
})

function getScoreColor(score: number) {
  if (score >= 90) return 'text-green-600'
  if (score >= 50) return 'text-yellow-600'
  return 'text-red-600'
}

const scoreComparison = [
  { label: 'Performance', old: 67, new: 95 },
  { label: 'Accessibility', old: 89, new: 100 },
  { label: 'Best Practices', old: 70, new: 100 },
  { label: 'SEO', old: 85, new: 100 },
]

const perfMetrics = [
  { label: 'First Contentful Paint', old: '1.3 s', new: '0.4 s' },
  { label: 'Largest Contentful Paint', old: '10.4 s', new: '0.8 s' },
  { label: 'Cumulative Layout Shift', old: '0.000', new: '0.000' },
  { label: 'Total Blocking Time', old: '0 ms', new: '0 ms' },
  { label: 'Speed Index', old: '2.3 s', new: '0.6 s' },
]

const issueCategories = [
  {
    title: 'Performance',
    issues: [
      { problem: 'Largest Contentful Paint of 10.4 seconds', fix: 'Optimized to under 0.8 seconds with SSR and minimal JS' },
      { problem: 'Heavy third-party platform (Duda) adding bloat', fix: 'Lean Nuxt 3 build with tree-shaken Tailwind CSS' },
      { problem: 'Performance score of 67', fix: 'New site achieves 95+ performance score' },
    ],
  },
  {
    title: 'Best Practices',
    issues: [
      { problem: 'Best Practices score of 70', fix: 'Perfect 100 with security headers and modern build' },
      { problem: 'Missing security headers', fix: 'X-Frame-Options, HSTS, CSP, Referrer-Policy headers' },
      { problem: 'Multiple broken pages (404 errors for tile, onyx, basement pages)', fix: 'All service pages working with proper routing' },
    ],
  },
  {
    title: 'SEO',
    issues: [
      { problem: 'No XML sitemap', fix: 'Auto-generated sitemap.xml with all pages' },
      { problem: 'Missing structured data', fix: 'JSON-LD schema for HomeAndConstructionBusiness and Service types' },
      { problem: 'No meta descriptions', fix: 'Unique meta descriptions on every page' },
    ],
  },
  {
    title: 'Accessibility',
    issues: [
      { problem: 'Accessibility score of 89', fix: 'Perfect 100 with semantic HTML and WCAG compliance' },
    ],
  },
]

const features = [
  { title: 'Earthy Craftsman Design', desc: 'Dark olive and terracotta palette with Josefin Sans typography — warm, inviting, and professional.' },
  { title: '10x Faster Loading', desc: 'LCP dropped from 10.4 seconds to under 0.8 seconds — a massive improvement.' },
  { title: '3 Dedicated Service Pages', desc: 'Individual pages for kitchen, bathroom, and basement with detailed descriptions.' },
  { title: 'Filterable Gallery', desc: 'Browse projects by category with clean, organized project cards.' },
  { title: 'SEO Optimized', desc: 'Meta descriptions, structured data, sitemap, and semantic HTML.' },
  { title: 'Zero Hosting Cost', desc: 'Hosted on Netlify with global CDN, SSL, and no monthly fees.' },
]
</script>
