import axios, { AxiosInstance } from 'axios';

const baseUrl = import.meta.env.VITE_BASE_URL_API;

interface CreateApiProps {
	token?: string;
}

export function createApi({ token }: CreateApiProps): AxiosInstance {
	const api = axios.create({
		baseURL: baseUrl,
		timeout: 10000,
		headers: {
			'Content-Type': 'application/json'
		}
	});

	// 🔐 Interceptor de Request (adiciona token)
	api.interceptors.request.use(
		(config) => {
			if (token) {
				config.headers.Authorization = `Bearer ${token}`;
			}
			return config;
		},
		(error) => Promise.reject(error)
	);

	// 🚨 Interceptor de Response (tratamento global de erros)
	api.interceptors.response.use(
		(response) => response,
		(error: any) => {
			if (error.response) {
				if (error.response.status === 401) {
					console.warn('Token expirado ou inválido.');
					// Aqui você pode redirecionar para login
				}

				if (error.response.status === 500) {
					console.error('Erro interno no servidor.');
				}
			}

			return Promise.reject(error);
		}
	);

	return api;
}
