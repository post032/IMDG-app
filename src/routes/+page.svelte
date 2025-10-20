<script lang="ts">
	import { authStore } from '$lib/stores/authStore';
	import Imdg from '../components/IMDG/Imdg.svelte';
	let isAuthenticated = $derived($authStore.isAuthenticated);
</script>

<svelte:head>
	<title>Главная</title>
	<meta name="description" content="Главная страница" />
</svelte:head>

<section class="flex flex-col items-center p-2 pt-4">
	<h1 class="text-center text-3xl text-gray-800">Реестр данных из справочника IMDG</h1>
	{#if isAuthenticated}
		<Imdg />
	{:else}
		<div class="flex flex-col justify-center gap-3 pt-8 sm:flex-row sm:items-center">
			<p>Для просмотра реестра данных из справочника IMDG вам необходимо войти в свой аккаунт.</p>
			<a
				class="text hover:bg flex items-center justify-center border-1 px-4 py-2 text-center font-bold"
				href="/auth">Вход</a
			>
		</div>
	{/if}
</section>
