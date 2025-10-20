import { writable } from 'svelte/store';
import type { AuthState, LoginCredentials } from '../types/authType';
import { API_BASE_URL, LOGIN, REFRESH } from '$lib/api/api';
import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import { saveToken } from '$lib/utils/tokenUtils';

const initialState: AuthState = {
	isAuthenticated: false,
	isLoading: false,
	error: null
};
const createAuthStore = () => {
	const { subscribe, set, update } = writable<AuthState>(initialState);
	return {
		subscribe,

		login: async (credentials: LoginCredentials) => {
			update((state) => ({ ...state, isLoading: true, error: null }));
			const { email, password } = credentials;
			const headerCredentials = btoa(`${email}:${password}`);
			try {
				const response = await fetch(`${API_BASE_URL}${LOGIN}`, {
					method: 'GET',
					headers: {
						Authorization: `Basic ${headerCredentials}`
					}
				});

				if (response.ok) {
					const data = await response.json();
					saveToken(data.access.token);

					set({
						isAuthenticated: true,
						isLoading: false,
						error: null
					});
					goto(resolve('/'));
				} else {
					throw new Error('Ошибка входа');
				}
			} catch (error) {
				update((state) => ({
					...state,
					isLoading: false,
					error: error instanceof Error ? error.message : 'Ошибка входа'
				}));
				throw error;
			}
		},
		logout: () => {
			// тут будет запрос на выход
			localStorage.removeItem('token');
			localStorage.removeItem('token_expires');
			set(initialState);
		},
		checkAuth: () => {
			const token = localStorage.getItem('token');
			if (token) {
				try {
					set({
						isAuthenticated: true,
						isLoading: false,
						error: null
					});
				} catch {
					set(initialState);
				}
			}
		},
		clearError: () => {
			update((state) => ({ ...state, error: null }));
		}
	};
};

export const authStore = createAuthStore();
