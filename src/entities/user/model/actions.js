import { createAsyncThunk } from '@reduxjs/toolkit';
import { authInstance, setAuthHeader } from '@/shared/api/instance';

/*
 * POST @ /users/signup
 * body: { name, email, password }
 */
export const register = createAsyncThunk(
    'user/register',
    async (credentials, thunkAPI) => {
        try {
            const { data } = await authInstance.post('/users/signup', credentials);
            // Після успішної реєстрації встановлюємо токен в axios
            setAuthHeader(data.token);
            return data;
        } catch (error) {
            // Передаємо повідомлення про помилку для toast
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || 'Registration failed'
            );
        }
    }
);

/*
 * POST @ /users/signin
 * body: { email, password }
 */
export const login = createAsyncThunk(
    'user/login',
    async (credentials, thunkAPI) => {
        try {
            const { data } = await authInstance.post('/users/signin', credentials);
            setAuthHeader(data.token);
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || 'Login failed'
            );
        }
    }
);

/*
 * POST @ /users/signout
 * headers: Authorization: Bearer token
 */
export const logout = createAsyncThunk(
    'user/logout',
    async (_, thunkAPI) => {
        try {
            await authInstance.post('/users/signout');
            // Очищаємо заголовок після виходу будемо в слайсі або тут через clearAuthHeader
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);