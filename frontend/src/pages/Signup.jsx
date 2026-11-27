import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { signupRequest } from '../api/auth';
import AuthLayout from '../components/AuthLayout';

const inputClassName =
  'w-full rounded-lg border-2 border-[#62A8AC] bg-[#A1D2CE]/10 px-3 py-2 text-sm text-[#50858B] placeholder-[#62A8AC]/70 focus:outline-none focus:border-[#5497A7] focus:ring-2 focus:ring-[#78CAD2]/50 disabled:opacity-60 transition';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError('');
    setIsSubmitting(true);

    try {
      const data = await signupRequest({
        email: email.trim(),
        username: username.trim(),
        password,
      });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      navigate('/emp');
    } catch (err) {
      setServerError(err.message || 'Unable to sign up');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-[88px_1fr] items-center gap-1.5 sm:gap-3">
          <label
            htmlFor="username"
            className="text-sm font-semibold text-[#50858B] sm:text-right"
          >
            Username:
          </label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isSubmitting}
            autoComplete="username"
            required
            className={inputClassName}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[88px_1fr] items-center gap-1.5 sm:gap-3">
          <label
            htmlFor="email"
            className="text-sm font-semibold text-[#50858B] sm:text-right"
          >
            Email:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
            autoComplete="email"
            required
            className={inputClassName}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[88px_1fr] items-center gap-1.5 sm:gap-3">
          <label
            htmlFor="password"
            className="text-sm font-semibold text-[#50858B] sm:text-right"
          >
            Password:
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
            autoComplete="new-password"
            required
            className={inputClassName}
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

        <div className="pt-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#5497A7] hover:bg-[#50858B] active:bg-[#50858B] text-white font-semibold py-3 px-4 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-[#78CAD2] disabled:opacity-60 transition cursor-pointer"
          >
            {isSubmitting ? 'Signing up...' : 'Sign Up'}
          </button>
        </div>
      </form>

      <p className="mt-5 text-center text-xs sm:text-sm text-[#50858B]">
        Do you have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#5497A7] hover:text-[#50858B] underline underline-offset-2 transition"
        >
          Log In
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Signup;
