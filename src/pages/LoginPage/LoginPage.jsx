import { LoginForm } from '@/features/auth/ui/LoginForm/LoginForm';
import { Link } from 'react-router-dom';

const LoginPage = () => {
    return (
        <main>
            <h1>Log In</h1>
            <LoginForm />
            <p>
                Don’t have an account? <Link to="/register">Register</Link>
            </p>
        </main>
    );
};

export default LoginPage;