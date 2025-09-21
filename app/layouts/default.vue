<template>
	<main class="h-full overflow-x-hidden bg-pertama">
		<section class="px-5 md:px-20 py-2 h-96 flex pt-28 h-50">
			<div class="flex flex-col gap-3">
				<h1 class="text-5xl md:text-7xl font-bold uppercase text-slate-200">Aji Prayoga</h1>
				<div class="flex items-center gap-2">
					<h3 class="text-xl font-semibold text-slate-300">Teacher I</h3>
					<h3 class="text-xl font-semibold text-slate-300">Coder I </h3>
					<h3 class="text-xl font-semibold text-slate-300">Grapich Designer</h3>
				</div>
				<h4 class="text-md font-sans text-slate-400">Using Technology for a Better World</h4>
				<div class="flex items-center gap-7 pt-10">
					<a href="https://www.facebook.com/adji.prayoga.79" target="_blank"><Icon name='fa:facebook' class='text-3xl text-slate-400 hover:text-slate-200' /></a>
					<a href="https://www.instagram.com/hollaaji18" target="_blank"><Icon name='fa:instagram' class='text-3xl text-slate-400 hover:text-slate-200' /></a>			
					<a href="https://www.github.com/useraji" target="_blank"><Icon name='fa:github' class='text-3xl text-slate-400 hover:text-slate-200' /></a>				
				</div>
			</div>
		</section>
		<about/>
		<school/>
		<work />
		<portofolio/>
		<div class="px-5 px-5 h-20 flex items-center justify-center">
			<NuxtLink to='/more' class="btn btn-primary mt-3 self-start px-4 py-2 rounded font-medium inline-flex items-center gap-2 w-fit">More Portofolio</NuxtLink>
		</div>
	</main>
</template>