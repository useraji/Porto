<template>
  <main class="px-5 md:px-20 h-full pt-10 overflow-x-hidden ">
    <!-- Header Sticky -->
    <div class="w-full py-3 sticky z-50 top-0 bg-pertama">
      <h1 class="text-xl font-bold">WORK EXPERIENCE</h1>
    </div>

    <!-- 
      OPTIMASI 1: v-for ditempatkan langsung pada elemen yang diulang.
      Ini menghilangkan satu level div yang tidak perlu untuk setiap item.
    -->
    <div 
      v-for="item in items" 
      :key="item.nama" 
      class="bg-base-100 p-5 w-full md:w-[40em] rounded-xl shadow-md flex flex-col md:flex-row gap-6 md:gap-8 my-5"
    >
      <!-- Gambar Dinamis -->
      <img 
        :src="item.gambar" 
        :alt="item.nama" 
        class="w-full md:w-48 h-48 rounded-xl object-cover flex-shrink-0"
      />

      <!-- Konten Deskripsi -->
      <div class="flex flex-col justify-start gap-3 flex-grow">
        <h3 class="text-xl md:text-2xl font-bold">{{ item.nama }}</h3>
        <h4 class="text-md font-semibold text-slate-300">{{ item.tahun }}</h4>
        <p class="font-serif text-sm text-slate-400 leading-relaxed">{{ item.deskripsi }}</p>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';

// OPTIMASI 2: Impor gambar secara langsung untuk penanganan aset yang lebih bersih.
import image1 from '../assets/images1.jpg';
import image2 from '../assets/images2.jpg';
import image3 from '../assets/images3.jpg';
import image4 from '../assets/images4.jpg';

const items = ref([
  {
    nama: 'PT. Kreasi Putra Hotama',
    gambar: image1, // Gunakan variabel yang sudah diimpor
    tahun: '2021',
    deskripsi: 'Melaksanakan MBKM Magang KWU berbasis IT melalui pelatihan UI/UX, Desain Grafis, Pengembangan Website, Digital Marketing'
  },
  {
    nama: 'SMA Islam Bawari Pontianak',
    gambar: image4,
    tahun: '2022',
    deskripsi: 'Melaksanakan MBKM Asistensi Mengajar pada mata pelajaran ekonomi guna mendapatkan pengalaman kontekstual dalam mengajar'
  },
  {
    nama: 'Tim PKM Pelatihan Video Pembelajaran',
    gambar: image2,
    tahun: '2021',
    deskripsi: 'Menjadi anggota tim pengembangan pembuatan video pembelajaran dalam meningkatkan kompetensi guru SMP sekecamatan Sungai Kakap Kabupaten Kubu Raya'
  },
  {
    nama: 'TIM Akreditasi Magister Pendidikan Ekonomi FKIP UNTAN',
    gambar: image2, // Menggunakan gambar yang sama, ini efisien karena hanya diimpor sekali
    tahun: '2021',
    deskripsi: 'Menjadi tim pendukung dalam mempersiapkan, mengelola, dan melaksanakan Akreditasi Prodi S2 Pendidikan Ekonomi FKIP UNTAN'
  },
  {
    nama: 'SMP Islam Tahfizhul Quran Kubu Raya',
    gambar: image3,
    tahun: '2023 - 2024',
    deskripsi: 'Menjadi Guru mata pelajaran IPS untuk kelas VII, VIII, dan IX dengan kurikulum Merdeka dan Kurikulum 2013, serta menjadi Tutor pelajaran tersebut dalam OSN. Aktif dalam membantu pengelolaan dan pengembangan kegiatan akademik dan non-akademik sekolah'
  },
  {
    nama: 'BLKK Madrasatul Quran Kubu Raya',
    gambar: image3,
    tahun: '2023 - 2024',
    deskripsi: 'Menjadi pengelola lembaga pelatihan kerja dibawah kementerian ketenagakerjaan, dengan tupoksi merancang, melaksanakan, serta mengevaluasi kegiatan di balai latihan kerja'
  }
]);
</script>
