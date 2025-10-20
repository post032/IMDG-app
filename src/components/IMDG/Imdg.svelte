<script lang="ts">
	import { onMount } from 'svelte';
	import { API_BASE_URL, BASE_IMDG } from '$lib/api/api';
	import type { ImdgData } from '$lib/types/imdgType';
	import PaginationForm from '../pagination/PaginationForm.svelte';
	import Filter from '../filter/Filter.svelte';
	import { encodeFilter, createFilter } from '$lib/utils/filterUtils';

	let data: ImdgData[] | null = $state(null);
	let loading: boolean = $state(true);
	let error: string | null = $state(null);
	let token: string | null = localStorage.getItem('token') || '';
	let valuePage: number = $state(1);
	let filter: string = $state('');

	const applyNameFilter = (searchTerm: string) => {
		if (!searchTerm.trim()) {
			filter = '';
			onLoadIMDG();
			return;
		}

		const filterObj = createFilter.like('name', `%${searchTerm}%`);
		filter = encodeFilter(filterObj);
		onLoadIMDG();
	};

	const handleInput = (event: Event) => {
		const target = event.target as HTMLInputElement;
		applyNameFilter(target.value);
		valuePage = 1;
	};

	const clearFilter = () => {
		filter = '';
		onLoadIMDG();
		valuePage = 1;
	};

	const onLoadIMDG = async (page?: number) => {
		let url = page ? `${API_BASE_URL}${BASE_IMDG}?page=${page}` : `${API_BASE_URL}${BASE_IMDG}`;
		if (filter) {
			url += `${page ? '&' : '?'}filter=${filter}`;
		}

		try {
			const response = await fetch(url, {
				headers: {
					Token: token
				}
			});

			if (!response.ok) {
				throw new Error(`Ошибка. Статус: ${response.status}`);
			}

			data = await response.json();
		} catch (err) {
			error = err instanceof Error ? err.message : 'Ошибка загрузки, повторите попытку позднее';
		} finally {
			loading = false;
		}
	};

	const onLoadPageIMDG = (value: number) => {
		onLoadIMDG(value);
	};

	onMount(() => {
		onLoadIMDG();
	});
</script>

<div class="min-h-screen w-full bg-gray-50 px-2 py-8 sm:px-6 lg:px-8">
	<Filter {clearFilter} {handleInput} />

	{#if loading}
		<div class="flex items-center justify-center py-12">
			<div class="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
			<span class="ml-4 text-gray-600">Данные загружаются...</span>
		</div>
	{:else if error}
		<div class="rounded-lg border border-red-200 bg-red-50 p-4">
			<div class="flex">
				<div class="flex-shrink-0">
					<svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
						<path
							fill-rule="evenodd"
							d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
							clip-rule="evenodd"
						/>
					</svg>
				</div>
				<div class="ml-3">
					<h3 class="text-sm font-medium text-red-800">Ошибка загрузки</h3>
					<p class="mt-1 text-sm text-red-700">{error}</p>
				</div>
			</div>
		</div>
	{:else if data}
		<table class="w-full table-fixed border-collapse border border-gray-400">
			<thead>
				<tr>
					<th class="w-15 caption-top border border-gray-300 bg-gray-500 p-3 text-left sm:w-15"
						><h3 class="text-white">ID</h3></th
					>
					<th class="border border-gray-300 p-3 text-left"><h3>Название</h3></th>
				</tr>
			</thead>
			<tbody>
				{#each data as item}
					<tr>
						<td class="w-15 border border-gray-300 bg-gray-500 p-2 sm:w-15 sm:whitespace-nowrap">
							<p class="text-sm text-white">{item.id}</p>
						</td>
						<td class="border border-gray-300 p-2">
							<p class="text-sm font-medium text-gray-900">
								{item.name}
							</p>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
		{#if data && data.length === 0}
			<p class="pt-5 text-center text-sm font-medium text-gray-900">Похоже список закончился!</p>
		{/if}
		<div class="flex flex-col gap-1 pt-5 sm:flex-row sm:items-center sm:justify-center">
			{#if valuePage > 2}
				<PaginationForm onLoadPage={() => onLoadPageIMDG((valuePage = 1))} name="первая страница" />
			{/if}
			{#if valuePage > 1}
				<PaginationForm
					onLoadPage={() => onLoadPageIMDG((valuePage -= 1))}
					name="предыдущая страница"
				/>
			{/if}
			{#if data && data.length === 10}
				<PaginationForm
					onLoadPage={() => onLoadPageIMDG((valuePage += 1))}
					name="следующая страница"
				/>
			{/if}
		</div>
	{:else}
		<div class="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
			<p class="text-yellow-800">Данные не найдены</p>
		</div>
	{/if}
</div>
