<script lang="ts">
	let { handleInput, clearFilter } = $props();
</script>

<div class="mx-auto w-full">
	<form class="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
		<div class="flex flex-row items-center justify-between">
			<h3 class="mb-3 text-lg font-medium text-gray-900">Фильтр</h3>
			<button
				type="reset"
				onclick={clearFilter}
				class="cursor-pointer border-0 bg-white p-0 text-sm font-medium text-gray-700 hover:text-red-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
			>
				Очистить
			</button>
		</div>
		<div class="flex flex-col gap-3 sm:flex-row sm:items-center">
			<div class="flex-1">
				<label for="name" class="mb-1 block text-sm font-medium text-gray-700"
					>Поиск по названию</label
				>
				<div class="flex gap-2">
					<input
						id="name"
						type="text"
						onchange={handleInput}
						placeholder="Введите название..."
						class="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none sm:text-sm"
					/>
					<button
						type="submit"
						class="cursor-pointer rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
					>
						Найти
					</button>
				</div>
			</div>
		</div>
	</form>
</div>
