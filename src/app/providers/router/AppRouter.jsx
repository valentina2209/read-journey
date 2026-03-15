import { Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { PrivateRoute } from './PrivateRoute';
import { RestrictedRoute } from './RestrictedRoute';

// Ледаче завантаження сторінок (FSD: pages/...)
const RegisterPage = lazy(() => import('@/pages/RegisterPage/RegisterPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage/LoginPage'));
const RecommendedPage = lazy(() => import('@/pages/RecommendedPage/RecommendedPage'));

export const AppRouter = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route
                    path="/register"
                    element={<RestrictedRoute component={<RegisterPage />} />}
                />
                <Route
                    path="/login"
                    element={<RestrictedRoute component={<LoginPage />} />}
                />
                <Route
                    path="/recommended"
                    element={<PrivateRoute component={<RecommendedPage />} />}
                />


                {<Route path="/" element={<Navigate to="/recommended" />} />}

                {/* <Route path="*" element={<Navigate to="/" />} /> */}
            </Routes>
        </Suspense>
    );
};