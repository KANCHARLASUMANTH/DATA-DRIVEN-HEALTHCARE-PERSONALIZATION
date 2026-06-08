import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import { useTheme } from '../../contexts/ThemeContext';

const Layout = () => {
  const { theme } = useTheme();
  
  return (
    <div className={`min-h-screen flex flex-col ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Header />
      <div className="flex flex-col md:flex-row flex-grow">
        <main className="flex-grow p-4 md:p-8 transition-all">
          <Outlet />
        </main>
        <Sidebar />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;