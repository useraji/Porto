<template>
	<main class="px-5 md:px-20 h-full pt-10 pb-10">
    <!-- Header -->
    <div class="w-full py-3 bg-pertama mb-8">
      <h1 class="text-xl font-bold text-white">PORTOFOLIO WEBSITE</h1>
    </div>

    <div class="flex flex-col items-start gap-8">
      <div
        v-for="item in items"
        :key="item.nama"
        class="hover:bg-base-100 p-5 shadow-lg rounded-xl w-full max-w-4xl flex flex-col md:flex-row gap-6 items-start transition-all duration-300 ease-in-out"
      >
        <!-- Gambar Portofolio -->
        <img
          :src="item.gambar"
          :alt="`Tampilan proyek ${item.nama}`"
          class="w-full h-48 md:w-56 rounded-lg object-cover flex-shrink-0 shadow-md"
          loading="lazy"
        />

        <!-- Konten Teks -->
        <div class="flex flex-col gap-3 flex-1">
          <h3 class="text-2xl font-bold text-white">{{ item.nama }}</h3>
          <p class="text-slate-400 leading-relaxed text-sm md:text-base">
            {{ item.deskripsi }}
          </p>
          <a
            :href="item.alamat"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary mt-3 self-start px-4 py-2 rounded font-medium inline-flex items-center gap-2 w-fit"
          >
            Visit Site
            <icon name="mdi:arrow-right" class="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>

    <desain/>
    <sertifikat/>

    <div class="px-5 pt-10 h-20 flex items-center justify-center">
      <NuxtLink to='/' class="btn btn-primary mt-3 self-start px-4 py-2 rounded font-medium inline-flex items-center gap-2 w-fit">Back to Home</NuxtLink>
    </div>
  </main>
</template>

<script setup>
	definePageMeta({
		layout: 'moreporject'
	})

import { ref } from 'vue'; // Pastikan ref diimpor

// PERBAIKAN 1: Typo pada nama variabel (imgage -> image)
import image1 from '../assets/pr/pj1.jpg';
import image2 from '../assets/pr/pj2.jpg';

// Data portofolio yang akan dirender oleh v-for
const items = ref([
  {
    nama: 'Datakite FKIP Untan', 
    alamat: 'https://datakite.vercel.app/', 
    gambar: image1, // Gunakan variabel yang sudah diimpor
    deskripsi: "Merupakan website wadah informasi berbasis data di lingkungan KBM FKIP UNTAN, dibangun untuk mempermudah akses data dan informasi."
  },
  {
    nama: 'HMP PDE FKIP Untan', 
    alamat: 'https://hmppdefkip.netlify.app/', 
    gambar: image2, 
    deskripsi: "Website resmi Himpunan Mahasiswa Program Studi Pendidikan Ekonomi FKIP UNTAN sebagai pusat informasi dan kegiatan organisasi."
  },
  // Anda bisa menambahkan lebih banyak proyek di sini
] );

</script>
