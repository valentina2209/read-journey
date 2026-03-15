import { createSlice, isAnyOf } from '@reduxjs/toolkit';
import { register, login, logout } from './actions';

const initialState = {
    user: { name: null, email: null },
    token: null,
    refreshToken: null,
    isLoggedIn: false,
    isRefreshing: false,
    isLoading: false,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(logout.fulfilled, (state) => {
                state.user = { name: null, email: null };
                state.token = null;
                state.refreshToken = null;
                state.isLoggedIn = false;
                state.isLoading = false;
            })

            .addMatcher(
                isAnyOf(register.fulfilled, login.fulfilled),
                (state, action) => {
                    state.user = {
                        name: action.payload.name,
                        email: action.payload.email
                    };
                    state.token = action.payload.token;
                    state.refreshToken = action.payload.refreshToken;
                    state.isLoggedIn = true;
                    state.isLoading = false;
                }
            )

            .addMatcher(
                isAnyOf(register.pending, login.pending, logout.pending),
                (state) => {
                    state.isLoading = true;
                }
            )
            .addMatcher(
                isAnyOf(register.rejected, login.rejected, logout.rejected),
                (state) => {
                    state.isLoading = false;
                }
            );
    },
});

export const userReducer = userSlice.reducer;