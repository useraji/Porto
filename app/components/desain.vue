<template>
  <main class="pt-5 overflow-x-hidden ">
    <!-- Header -->
    <div class="w-full py-4 sticky top-0 z-50 bg-pertama mb-10">
      <h1 class="text-2xl font-bold text-white">
        PORTOFOLIO DESAIN
      </h1>
    </div>

    <!-- Marquee Container -->
    <div class="overflow-hidden rounded-xl bg-base-500 p-4 shadow-inner">
      <NuxtMarquee :duration="25" direction="left" pause-on-hover class="py-4">
        <div class="flex flex-row gap-6 md:gap-8">
          <!-- Setiap gambar punya ukuran tetap -->
          <div
            v-for="(gambar, index) in items"
            :key="index"
            class="flex-shrink-0 w-48 h-48 md:w-60 md:h-60 lg:w-72 lg:h-72 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <img
              :src="gambar"
              :alt="`Desain ke-${index + 1}`"
              class="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </NuxtMarquee>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'

// Import semua gambar JPG dari folder `/assets/desain/`
const gambarModules = import.meta.glob('../assets/desain/*.jpg', { eager: true })

// Ekstrak menjadi array URL gambar
const daftarGambar = computed(() => {
  return Object.values(gambarModules).map(m => m.default)
})

// Simpan ke ref agar bisa digunakan di template
const items = ref(daftarGambar.value)
</script>