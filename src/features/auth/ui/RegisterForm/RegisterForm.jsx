import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { register } from '@/entities/user/model/actions.js';
import { registerSchema } from '@/shared/lib/schemas/registerSchema';
import toast from 'react-hot-toast';
import s from './RegisterForm.module.css';

export const RegisterForm = () => {
    const dispatch = useDispatch();

    const {
        register: registerInput,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm({
        resolver: yupResolver(registerSchema),
        mode: 'onTouched', // Валідація спрацьовуватиме при виході з інпуту
    });

    const onSubmit = async (data) => {
        try {
            // unwrap() дозволяє зловити помилку в блоці catch, якщо thunk поверне rejectWithValue
            await dispatch(register(data)).unwrap();
            toast.success('Welcome! Registration successful.');
            reset();
        } catch (error) {
            toast.error(error); // Виведе повідомлення від бекенду
        }
    };

    return (
        <form className={s.form} onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className={s.field}>
                <input
                    {...registerInput('name')}
                    placeholder="Name"
                    className={errors.name ? s.inputError : s.input}
                />
                {errors.name && <p className={s.errorText}>{errors.name.message}</p>}
            </div>

            <div className={s.field}>
                <input
                    {...registerInput('email')}
                    type="email"
                    placeholder="Email"
                    autoComplete='email'
                    className={errors.email ? s.inputError : s.input}
                />
                {errors.email && <p className={s.errorText}>{errors.email.message}</p>}
            </div>

            <div className={s.field}>
                <input
                    {...registerInput('password')}
                    type="password"
                    placeholder="Password"
                    autoComplete='new-password'
                    className={errors.password ? s.inputError : s.input}
                />
                {errors.password && <p className={s.errorText}>{errors.password.message}</p>}
            </div>

            <button type="submit" className={s.button}>
                Registration
            </button>
        </form>
    );
};