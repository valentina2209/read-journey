import { RegisterForm } from '@/features/auth/ui/RegisterForm/RegisterForm';
import { Link } from 'react-router-dom';

const RegisterPage = () => {
    return (
        <main>
            <h1>Register</h1>
            <RegisterForm />
            <p>
                Already have an account? <Link to="/login">Log In</Link>
            </p>
        </main>
    );
};

export default RegisterPage;