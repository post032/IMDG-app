<script lang="ts">
	import { authStore } from '$lib/stores/authStore';
	import type { LoginCredentials } from '$lib/types/authType.ts';

	let credentials: LoginCredentials = {
		email: '',
		password: ''
	};

	credentials.email = 'test@test';
	credentials.password = '123456';

	let isLoading = $authStore.isLoading;
	let error = $authStore.error;
</script>

<form
	onsubmit={() => authStore.login(credentials)}
	class="mt-8 w-10/12 max-w-md space-y-4 rounded-lg bg-white p-6 shadow-md"
>
	<h2 class="mb-6 text-2xl font-bold text-gray-800">Вход в систему</h2>
	<div>
		<label for="email" class="font-msedium block text-sm text-gray-700"> Email </label>
		<input
			type="email"
			id="email"
			bind:value={credentials.email}
			required
			class="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
		/>
	</div>

	<div>
		<label for="password" class="block text-sm font-medium text-gray-700"> Пароль </label>
		<input
			type="password"
			id="password"
			bind:value={credentials.password}
			required
			class="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
		/>
	</div>

	{#if error}
		<div class="rounded border border-red-400 bg-red-100 px-4 py-3 text-red-700">
			{error}
		</div>
	{/if}

	<button
		type="submit"
		disabled={isLoading}
		class="flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50"
	>
		{#if isLoading}
			<svg
				class="mr-3 -ml-1 h-5 w-5 animate-spin text-white"
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
			>
				<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"
				></circle>
				<path
					class="opacity-75"
					fill="currentColor"
					d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
				></path>
			</svg>
			Вход...
		{:else}
			Войти
		{/if}
	</button>
</form>
