import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { selectIsLoggedIn } from '@/entities/user/model/selectors';

/**
 * Для сторінок типу Login/Register. 
 * Якщо юзер залогінений — перенаправляємо на /recommended
 */
export const RestrictedRoute = ({ component: Component, redirectTo = '/recommended' }) => {
    const isLoggedIn = useSelector(selectIsLoggedIn);

    return isLoggedIn ? <Navigate to={redirectTo} /> : Component;
};