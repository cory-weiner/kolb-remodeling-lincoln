<template>
  <div>
    <section class="bg-olive-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <h1 class="font-heading text-4xl md:text-5xl text-white">Contact Us</h1>
        <p class="font-body text-olive-200 mt-3">Get a free estimate on your remodeling project.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="grid md:grid-cols-2 gap-10">
        <div>
          <h2 class="font-heading text-2xl text-gray-800">Get in Touch</h2>
          <div class="font-body text-gray-600 mt-4 space-y-3">
            <p><strong>Phone:</strong> <a href="tel:4024894500" class="text-terra-500 font-semibold hover:underline">(402) 489-4500</a></p>
            <p><strong>Email:</strong> <a href="mailto:kolbremodeling@gmail.com" class="text-terra-500 hover:underline">kolbremodeling@gmail.com</a></p>
            <p><strong>Location:</strong> Lincoln, NE</p>
          </div>
          <div class="mt-6">
            <h3 class="font-heading text-lg text-gray-800">Business Hours</h3>
            <div class="font-body text-sm text-gray-600 mt-2 space-y-1">
              <p>Monday - Friday: 8:00am - 5:00pm</p>
              <p>Saturday - Sunday: Closed</p>
            </div>
          </div>
          <div class="bg-olive-50 p-5 rounded-lg mt-6">
            <p class="font-body text-sm text-gray-600">Licensed | Bonded | Insured | BBB Accredited</p>
          </div>
        </div>

        <form name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" class="space-y-4">
          <input type="hidden" name="form-name" value="contact" />
          <p class="hidden"><label>Don't fill this out: <input name="bot-field" /></label></p>
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label for="first-name" class="font-body text-sm text-gray-700 font-semibold">First Name *</label>
              <input id="first-name" name="first-name" type="text" required class="w-full mt-1 px-4 py-2 border border-gray-300 rounded font-body text-sm focus:outline-none focus:border-terra-500" />
            </div>
            <div>
              <label for="last-name" class="font-body text-sm text-gray-700 font-semibold">Last Name *</label>
              <input id="last-name" name="last-name" type="text" required class="w-full mt-1 px-4 py-2 border border-gray-300 rounded font-body text-sm focus:outline-none focus:border-terra-500" />
            </div>
          </div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label for="email" class="font-body text-sm text-gray-700 font-semibold">Email *</label>
              <input id="email" name="email" type="email" required class="w-full mt-1 px-4 py-2 border border-gray-300 rounded font-body text-sm focus:outline-none focus:border-terra-500" />
            </div>
            <div>
              <label for="phone" class="font-body text-sm text-gray-700 font-semibold">Phone</label>
              <input id="phone" name="phone" type="tel" class="w-full mt-1 px-4 py-2 border border-gray-300 rounded font-body text-sm focus:outline-none focus:border-terra-500" />
            </div>
          </div>
          <div>
            <label for="message" class="font-body text-sm text-gray-700 font-semibold">Tell Us About Your Project *</label>
            <textarea id="message" name="message" rows="5" required class="w-full mt-1 px-4 py-2 border border-gray-300 rounded font-body text-sm focus:outline-none focus:border-terra-500"></textarea>
          </div>
          <button type="submit" class="btn-primary w-full text-center">Send Message</button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Contact Us',
  meta: [
    { name: 'description', content: 'Contact Kolb Remodeling Inc. for a free estimate on kitchen, bathroom, or basement remodeling in Lincoln, NE. Call (402) 489-4500.' },
  ],
})
</script>
