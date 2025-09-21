<template>
	<main>
		<div class="w-full py-4 sticky top-0 z-50 bg-pertama mb-10 overflow-x-hidden ">
	      <h1 class="text-2xl font-bold text-white">
	        SERTIFIKAT
	      </h1>
    	</div>

    	<div class="flex flex-wrap gap-5">
    	<div v-for="item in items" class="h-auto bg-base-500">
    		<img :src="item" alt="item" class="w-[25em]">
    	</div>    		
    	</div>
	</main>
</template>

<script setup>
	const gambarModules = import.meta.glob('../assets/Sertifikat/*.jpg', { eager: true });

	const daftarGambar = computed(() => {
	  return Object.values(gambarModules).map(m => m.default)
	})

	// Simpan ke ref agar bisa digunakan di template
	const items = ref(daftarGambar.value)

</script>