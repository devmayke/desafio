import { defineStore } from 'pinia';
import axios from 'axios';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: JSON.parse(localStorage.getItem('user') || 'null'),
        token: localStorage.getItem('token') || '',
    }),
    getters: {
        isAuthenticated: (state) => !!state.token,
    },
    actions: {
        async login(email: string, password: string) {
            try {
                const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
                const response = await axios.post(`${apiUrl}/login`, {
                    email,
                    password,
                });

                this.token = response.data.token;
                this.user = response.data.user;

                localStorage.setItem('token', this.token);
                localStorage.setItem('user', JSON.stringify(this.user));
                return true;
            } catch (error: any) {
                console.error('Login error:', error);
                throw error;
            }
        },
        async register(name: string, email: string, password: string) {
            try {
                const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
                await axios.post(`${apiUrl}/user`, {
                    name,
                    email,
                    password,
                });
                return await this.login(email, password);
            } catch (error: any) {
                console.error('Registration error:', error);
                throw error;
            }
        },
        logout() {
            this.token = '';
            this.user = null;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },
    },
});
