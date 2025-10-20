<script lang="ts">
	import { page } from '$app/state';
	import { authStore } from '$lib/stores/authStore';
	let isAuthenticated = $derived($authStore.isAuthenticated);
</script>

<nav class="item-center flex flex-row gap-3">
	{#if isAuthenticated}
		<button
			class="text hover:bg font-bold text-white"
			onclick={() => {
				authStore.logout();
			}}>Выход</button
		>
	{:else}
		<div
			class="flex items-center justify-center"
			aria-current={page.url.pathname === '/auth' ? 'page' : undefined}
		>
			<a class="text hover:bg flex items-center justify-center font-bold text-white" href="/auth"
				>Вход</a
			>
		</div>
	{/if}
</nav>
