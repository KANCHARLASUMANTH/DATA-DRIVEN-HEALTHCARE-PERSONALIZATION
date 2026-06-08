import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Menu, X, Sun, Moon, User, LogOut } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-sky-50'} shadow-md transition-colors duration-300 sticky top-0 z-50`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-green-600' : 'bg-green-500'}`}>
              <span className="text-white font-bold text-xl">H</span>
            </div>
            <span className={`font-bold text-2xl ${theme === 'dark' ? 'text-white' : 'text-green-600'}`}>HealthAdvisory</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Home</Link>
            <Link to="/articles" className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Articles</Link>
            <Link to="/consultation" className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Consultations</Link>
            <Link to="/medication" className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Medication</Link>
            <Link to="/symptoms" className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Symptoms</Link>
            <Link to="/contact" className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Contact</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={toggleTheme} 
              className={`p-2 rounded-full ${theme === 'dark' ? 'bg-gray-700 text-yellow-400' : 'bg-gray-200 text-gray-700'}`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 focus:outline-none">
                  <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center overflow-hidden">
                    {user?.profileImage ? (
                      <img src={user.profileImage} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      <User size={24} className="text-green-700" />
                    )}
                  </div>
                </button>
                <div className={`absolute right-0 mt-2 w-48 rounded-md shadow-lg ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} ring-1 ring-black ring-opacity-5 hidden group-hover:block transition-all duration-300`}>
                  <div className="py-1">
                    <p className="px-4 py-2 text-sm text-gray-500">Signed in as</p>
                    <p className="px-4 py-2 text-sm font-semibold">{user?.name}</p>
                    <Link to="/profile" className={`block px-4 py-2 text-sm ${theme === 'dark' ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}>Your Profile</Link>
                    {user?.role === 'admin' && (
                      <Link to="/admin" className={`block px-4 py-2 text-sm ${theme === 'dark' ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}>Admin Panel</Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className={`w-full text-left flex items-center px-4 py-2 text-sm ${theme === 'dark' ? 'text-red-400 hover:bg-gray-700' : 'text-red-600 hover:bg-gray-100'}`}
                    >
                      <LogOut size={16} className="mr-2" /> Sign out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                to="/auth"
                className={`px-4 py-2 rounded-md ${theme === 'dark' ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'} text-white transition duration-200`}
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleTheme} 
              className={`p-2 mr-2 rounded-full ${theme === 'dark' ? 'bg-gray-700 text-yellow-400' : 'bg-gray-200 text-gray-700'}`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-gray-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} className={theme === 'dark' ? 'text-white' : 'text-gray-700'} /> : <Menu size={24} className={theme === 'dark' ? 'text-white' : 'text-gray-700'} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className={`mt-4 md:hidden ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg shadow-lg p-4`}>
            <div className="flex flex-col space-y-3">
              <Link to="/" onClick={toggleMenu} className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Home</Link>
              <Link to="/articles" onClick={toggleMenu} className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Articles</Link>
              <Link to="/consultation" onClick={toggleMenu} className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Consultations</Link>
              <Link to="/medication" onClick={toggleMenu} className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Medication</Link>
              <Link to="/symptoms" onClick={toggleMenu} className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Symptoms</Link>
              <Link to="/contact" onClick={toggleMenu} className={`${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'} transition duration-200`}>Contact</Link>
              
              {isAuthenticated ? (
                <>
                  <div className="border-t border-gray-200 my-2 pt-2">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-green-200 flex items-center justify-center overflow-hidden">
                        {user?.profileImage ? (
                          <img src={user.profileImage} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                          <User size={20} className="text-green-700" />
                        )}
                      </div>
                      <span className={theme === 'dark' ? 'text-white' : 'text-gray-700'}>{user?.name}</span>
                    </div>
                    <Link to="/profile" onClick={toggleMenu} className={`block py-2 ${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'}`}>Your Profile</Link>
                    {user?.role === 'admin' && (
                      <Link to="/admin" onClick={toggleMenu} className={`block py-2 ${theme === 'dark' ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-green-600'}`}>Admin Panel</Link>
                    )}
                    <button
                      onClick={() => {
                        handleLogout();
                        toggleMenu();
                      }}
                      className={`flex items-center py-2 ${theme === 'dark' ? 'text-red-400' : 'text-red-600'}`}
                    >
                      <LogOut size={16} className="mr-2" /> Sign out
                    </button>
                  </div>
                </>
              ) : (
                <Link
                  to="/auth"
                  onClick={toggleMenu}
                  className={`mt-2 block px-4 py-2 rounded-md text-center ${theme === 'dark' ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'} text-white transition duration-200`}
                >
                  Sign In
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;