import axios from 'axios';

export const authInstance = axios.create({
    baseURL: 'https://readjourney.b.goit.study/api',
});

// Функція для встановлення/очищення токена в заголовок Authorization
export const setAuthHeader = (token) => {
    authInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
};

export const clearAuthHeader = () => {
    authInstance.defaults.headers.common.Authorization = '';
};