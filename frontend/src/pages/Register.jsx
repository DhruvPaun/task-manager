import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const { register: registerAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      role: 'user'
    }
  });

  const onSubmit = async (data) => {
    try {
      await registerAuth(data.name, data.email, data.password, data.role);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">Create an account</h2>
          <p className="text-sm text-gray-500 mt-2">Enter your details to get started.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              {...register('name', { required: 'Full name is required' })}
              type="text"
              placeholder="Full Name"
              className={`w-full px-4 py-3 border rounded-xl text-sm transition-all outline-none focus:ring-2 ${
                errors.name ? 'border-red-500 focus:ring-red-100' : 'border-gray-200 focus:ring-blue-50/50 focus:border-blue-400'
              }`}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1.5 ml-1">{errors.name.message}</p>}
          </div>

          <div>
            <input
              {...register('email', { 
                required: 'Email is required',
                pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
              })}
              type="email"
              placeholder="Email address"
              className={`w-full px-4 py-3 border rounded-xl text-sm transition-all outline-none focus:ring-2 ${
                errors.email ? 'border-red-500 focus:ring-red-100' : 'border-gray-200 focus:ring-blue-50/50 focus:border-blue-400'
              }`}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1.5 ml-1">{errors.email.message}</p>}
          </div>

          <div>
            <input
              {...register('password', { 
                required: 'Password is required',
                minLength: { value: 6, message: 'Min 6 characters' }
              })}
              type="password"
              placeholder="Password"
              className={`w-full px-4 py-3 border rounded-xl text-sm transition-all outline-none focus:ring-2 ${
                errors.password ? 'border-red-500 focus:ring-red-100' : 'border-gray-200 focus:ring-blue-50/50 focus:border-blue-400'
              }`}
            />
            {errors.password && <p className="text-xs text-red-500 mt-1.5 ml-1">{errors.password.message}</p>}
          </div>

          <div>
            <select
              {...register('role')}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm transition-all outline-none focus:ring-2 focus:ring-blue-50/50 focus:border-blue-400 bg-white"
            >
              <option value="user">User (View Only)</option>
              <option value="admin">Admin (Full Access)</option>
            </select>
          </div>

          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full py-3 mt-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {isSubmitting ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-gray-900 font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;