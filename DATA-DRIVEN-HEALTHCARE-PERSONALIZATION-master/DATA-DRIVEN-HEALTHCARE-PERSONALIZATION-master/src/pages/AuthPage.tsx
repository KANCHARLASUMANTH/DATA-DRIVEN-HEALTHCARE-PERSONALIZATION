import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Eye, EyeOff, Check, AlertCircle } from 'lucide-react';

const AuthPage = () => {
  const { theme } = useTheme();
  const { login, register } = useAuth();
  const navigate = useNavigate();
  
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'patient' as 'patient' | 'doctor'
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(null);
  };
  
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  
  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  
  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setError(null);
    setSuccess(null);
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'patient'
    });
  };
  
  const validateForm = () => {
    if (!isLogin && formData.password !== formData.confirmPassword) {
      setError("Passwords don't match");
      return false;
    }
    
    if (!isLogin && !formData.name.trim()) {
      setError("Name is required");
      return false;
    }
    
    if (!formData.email.trim()) {
      setError("Email is required");
      return false;
    }
    
    if (!formData.password.trim()) {
      setError("Password is required");
      return false;
    }
    
    if (!isLogin && formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    
    return true;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        navigate('/');
      } else {
        await register(formData.name, formData.email, formData.password, formData.role);
        setSuccess('Registration successful! You can now log in.');
        setIsLogin(true);
        setFormData(prev => ({
          ...prev,
          name: '',
          password: '',
          confirmPassword: '',
          role: 'patient'
        }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="max-w-md mx-auto">
      <div className={`rounded-xl p-8 shadow-md ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'}`}>
        <h1 className={`text-2xl font-bold mb-6 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {isLogin ? 'Sign In to Your Account' : 'Create an Account'}
        </h1>
        
        {/* Demo Account Info */}
        <div className={`mb-6 p-4 rounded-md text-sm ${theme === 'dark' ? 'bg-slate-600 text-gray-200' : 'bg-blue-50 text-blue-800'}`}>
          <h3 className="font-semibold mb-1">Demo Accounts:</h3>
          <ul className="space-y-1">
            <li>Patient: patient@example.com / password</li>
            <li>Doctor: doctor@example.com / password</li>
            <li>Admin: admin@example.com / password</li>
          </ul>
        </div>
        
        {error && (
          <div className={`p-4 mb-6 rounded-md flex items-start ${theme === 'dark' ? 'bg-red-900 text-red-100' : 'bg-red-50 text-red-700'}`}>
            <AlertCircle size={20} className="mr-2 flex-shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}
        
        {success && (
          <div className={`p-4 mb-6 rounded-md flex items-start ${theme === 'dark' ? 'bg-green-900 text-green-100' : 'bg-green-50 text-green-700'}`}>
            <Check size={20} className="mr-2 flex-shrink-0 mt-0.5" />
            <p>{success}</p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label htmlFor="name" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full p-3 rounded-md ${
                  theme === 'dark'
                    ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                    : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                placeholder="John Doe"
              />
            </div>
          )}
          
          <div>
            <label htmlFor="email" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full p-3 rounded-md ${
                theme === 'dark'
                  ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                  : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
              } border focus:outline-none focus:ring-2 focus:ring-green-500`}
              placeholder="johndoe@example.com"
            />
          </div>
          
          <div>
            <label htmlFor="password" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full p-3 rounded-md ${
                  theme === 'dark'
                    ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                    : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-3 top-3"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
                ) : (
                  <Eye size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
                )}
              </button>
            </div>
          </div>
          
          {!isLogin && (
            <>
              <div>
                <label htmlFor="confirmPassword" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full p-3 rounded-md ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                        : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                    } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={toggleConfirmPasswordVisibility}
                    className="absolute right-3 top-3"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
                    ) : (
                      <Eye size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
                    )}
                  </button>
                </div>
              </div>
              
              <div>
                <label htmlFor="role" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  I am a
                </label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-md ${
                    theme === 'dark'
                      ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                      : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                  } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                >
                  <option value="patient">Patient</option>
                  <option value="doctor">Healthcare Professional</option>
                </select>
              </div>
            </>
          )}
          
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full p-3 rounded-md ${
              theme === 'dark'
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-green-500 hover:bg-green-600'
            } text-white font-medium transition duration-200`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {isLogin ? 'Signing in...' : 'Creating account...'}
              </div>
            ) : (
              <>{isLogin ? 'Sign In' : 'Create Account'}</>
            )}
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <button
            onClick={toggleAuthMode}
            className={`text-sm ${theme === 'dark' ? 'text-green-400 hover:text-green-300' : 'text-green-600 hover:text-green-700'} transition duration-200`}
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;