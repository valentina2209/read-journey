import { configureStore } from '@reduxjs/toolkit';
import {
    persistStore,
    persistReducer,
    FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER
} from 'redux-persist';
import storage from 'redux-persist/es/storage';
import { userReducer } from '@/entities/user/model/slice';

const authPersistConfig = {
    key: 'user',
    storage,
    whitelist: ['token', 'refreshToken'], // Зберігаємо тільки токени
};

export const store = configureStore({
    reducer: {
        user: persistReducer(authPersistConfig, userReducer),
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);