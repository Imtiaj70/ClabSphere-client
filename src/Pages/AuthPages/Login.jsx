import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import useAuth from '../../hooks/useAuth';
import SocialLogin from './SocialLogin';
import logo from '../../assets/favicon.png';
import Loading from '../Loading';
import toast from 'react-hot-toast';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { signInWithEmailAndPasswordFunction, setLoading, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) return <Loading />;

  const handleLogin = (data) => {
    setLoading(true);
    signInWithEmailAndPasswordFunction(data.email, data.password)
      .then(() => {
        toast.success('Login successful');
        navigate(location?.state || '/');
      })
      .catch((error) => {
        toast.error(error.message || 'Login failed');
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="w-full max-w-md bg-base-100 rounded-2xl shadow-xl p-6">
        
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <img src={logo} alt="Logo" className="w-12 h-12" />
        </div>

        {/* Header */}
        <h2 className="text-2xl font-semibold text-center">Welcome back</h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Login to continue to ClubSphere
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
          
          {/* Email */}
          <div>
            <label className="label text-sm font-medium">Email</label>
            <input
              type="email"
              {...register('email', { required: true })}
              className="input input-bordered w-full focus:input-primary"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">
                Email is required
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="label text-sm font-medium">Password</label>
            <input
              type="password"
              {...register('password', {
                required: true,
                minLength: 6,
                pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/
              })}
              className="input input-bordered w-full focus:input-primary"
              placeholder="••••••••"
            />
            {errors.password?.type === 'required' && (
              <p className="text-xs text-red-500 mt-1">
                Password is required
              </p>
            )}
            {errors.password?.type === 'minLength' && (
              <p className="text-xs text-red-500 mt-1">
                Minimum 6 characters
              </p>
            )}
            {errors.password?.type === 'pattern' && (
              <p className="text-xs text-red-500 mt-1">
                Must include upper, lower, number & special character
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center text-sm">
            <Link to="/forget-password" className="text-primary hover:underline">
              Forget password?
            </Link>
          </div>

          {/* Button */}
          <button className="btn btn-primary w-full rounded-xl">
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm mt-6">
          Don’t have an account?
          <Link
            to="/register"
            state={location?.state}
            className="text-primary ml-1 hover:underline"
          >
            Register
          </Link>
        </p>

        {/* Divider */}
        <div className="divider text-sm text-gray-400">OR</div>

        {/* Social login */}
        <SocialLogin />
      </div>
    </div>
  );
};

export default Login;
