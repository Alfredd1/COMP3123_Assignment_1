import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { loginRequest } from '../api/auth';
import AuthLayout from '../components/AuthLayout';
import { useDispatch } from '../store/StoreContext';
import { setUserToken } from '../store/actions';

function Login() {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError('');
    setIsSubmitting(true);

    try {
      const data = await loginRequest({
        email: email.trim(),
        password,
      });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      navigate('/emp', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Unable to login');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold tracking-tight text-[#50858B] text-center mb-8">
        Flow
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-[88px_1fr] items-center gap-1.5 sm:gap-3">
          <label
            htmlFor="login-email"
            className="text-sm font-semibold text-[#50858B] sm:text-right"
          >
            Email:
          </label>
          <input
            id="login-email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-lg border-2 border-[#62A8AC] bg-[#A1D2CE]/10 px-3 py-2 text-sm text-[#50858B] placeholder-[#62A8AC]/70 focus:outline-none focus:border-[#5497A7] focus:ring-2 focus:ring-[#78CAD2]/50 disabled:opacity-60 transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[88px_1fr] items-center gap-1.5 sm:gap-3">
          <label
            htmlFor="login-password"
            className="text-sm font-semibold text-[#50858B] sm:text-right"
          >
            Password:
          </label>
          <input
            id="login-password"
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
            autoComplete="current-password"
            required
            placeholder="••••••••"
            className="w-full rounded-lg border-2 border-[#62A8AC] bg-[#A1D2CE]/10 px-3 py-2 text-sm text-[#50858B] placeholder-[#62A8AC]/70 focus:outline-none focus:border-[#5497A7] focus:ring-2 focus:ring-[#78CAD2]/50 disabled:opacity-60 transition"
          />
        </div>

        {serverError && (
          <p
            role="alert"
            className="text-sm text-red-600 text-center bg-red-50 border border-red-200 rounded-lg px-3 py-2"
          >
            {serverError}
          </p>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#5497A7] hover:bg-[#50858B] active:bg-[#50858B] text-white font-semibold py-2.5 px-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#78CAD2] disabled:opacity-60 transition cursor-pointer"
          >
            {isSubmitting ? 'Logging in...' : 'Log In'}
          </button>
        </div>
      </form>

      <p className="mt-6 text-center text-xs sm:text-sm text-[#50858B]">
        Don&apos;t have an account?{' '}
        <Link
          to="/signup"
          className="font-semibold text-[#5497A7] hover:text-[#50858B] underline underline-offset-2 transition"
        >
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
