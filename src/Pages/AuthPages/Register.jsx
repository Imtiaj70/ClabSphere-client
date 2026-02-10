import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import axios from 'axios';
import useAuth from '../../hooks/useAuth';
import SocialLogin from './SocialLogin';
import logo from '../../assets/favicon.png';
import Loading from '../Loading';
import toast from 'react-hot-toast';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const {
    createUserWithEmailAndPasswordFunction,
    updateUserProfile,
    loading,
    setLoading
  } = useAuth();

  const axiosSecure = useAxiosSecure();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) return <Loading />;

  const handleRegistration = (data) => {
    setLoading(true);
    const profileImg = data.photo[0];

    createUserWithEmailAndPasswordFunction(data.email, data.password)
      .then(() => {
        const formData = new FormData();
        formData.append('image', profileImg);

        const image_API_Url = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`;

        axios.post(image_API_Url, formData)
          .then(res => {
            const photoURL = res.data.data.url;

            // save user in database
            const userInfo = {
              name: data.name,
              email: data.email,
              photoURL
            };

            axiosSecure.post('/users', userInfo);

            // update firebase profile
            const userProfile = {
              displayName: data.name,
              photoURL
            };

            updateUserProfile(userProfile)
              .then(() => {
                toast.success('Account created successfully');
                navigate(location?.state || '/');
              })
              .catch(() => {
                toast.error('Profile update failed');
              })
              .finally(() => setLoading(false));
          })
          .catch(() => {
            toast.error('Image upload failed');
            setLoading(false);
          });
      })
      .catch((error) => {
        toast.error(error.message || 'Registration failed');
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="w-full max-w-md bg-base-100 rounded-2xl shadow-xl p-6">

        {/* Logo */}
        <div className="flex justify-center mb-4">
          <img src={logo} alt="Logo" className="w-12 h-12" />
        </div>

        {/* Header */}
        <h2 className="text-2xl font-semibold text-center">
          Create an account
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Join ClubSphere and get started
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(handleRegistration)} className="space-y-4">

          {/* Name */}
          <div>
            <label className="label text-sm font-medium">Name</label>
            <input
              type="text"
              {...register('name', { required: true })}
              className="input input-bordered w-full focus:input-primary"
              placeholder="Your name"
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1">
                Name is required
              </p>
            )}
          </div>

          {/* Photo */}
          <div>
            <label className="label text-sm font-medium">Profile photo</label>
            <input
              type="file"
              {...register('photo', { required: true })}
              className="file-input file-input-bordered w-full"
            />
            {errors.photo && (
              <p className="text-xs text-red-500 mt-1">
                Profile photo is required
              </p>
            )}
          </div>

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

          {/* Button */}
          <button className="btn btn-primary w-full rounded-xl">
            Register
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm mt-6">
          Already have an account?
          <Link
            to="/login"
            state={location?.state}
            className="text-primary ml-1 hover:underline"
          >
            Login
          </Link>
        </p>

        {/* Divider */}
        <div className="divider text-sm text-gray-400">OR</div>

        {/* Social */}
        <SocialLogin />
      </div>
    </div>
  );
};

export default Register;
