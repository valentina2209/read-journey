import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { login } from '@/entities/user/model/actions';
import { loginSchema } from '@/shared/lib/schemas/loginSchema';
import toast from 'react-hot-toast';
import s from './LoginForm.module.css';

export const LoginForm = () => {
    const dispatch = useDispatch();
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(loginSchema),
        mode: 'onTouched',
    });

    const onSubmit = async (data) => {
        try {
            await dispatch(login(data)).unwrap();
            toast.success('Welcome back!');
        } catch (error) {
            toast.error(error);
        }
    };

    return (
        <form className={s.form} onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className={s.field}>
                <input
                    {...register('email')}
                    type="email"
                    placeholder="Email"
                    autoComplete='email'
                    className={s.input}

                />
                {errors.email && <p className={s.errorText}>{errors.email.message}</p>}
            </div>

            <div className={s.field}>
                <input
                    {...register('password')}
                    type="password"
                    placeholder="Password"
                    autoComplete='current-password'
                    className={s.input}

                />
                {errors.password && <p className={s.errorText}>{errors.password.message}</p>}
            </div>

            <button type="submit" className={s.button}>Log In</button>
        </form>
    );
};