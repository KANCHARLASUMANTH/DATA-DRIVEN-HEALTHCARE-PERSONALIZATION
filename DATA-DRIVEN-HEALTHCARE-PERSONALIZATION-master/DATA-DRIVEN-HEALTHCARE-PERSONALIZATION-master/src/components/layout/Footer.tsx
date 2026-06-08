import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const { theme } = useTheme();
  
  return (
    <footer className={`${theme === 'dark' ? 'bg-slate-800 text-white' : 'bg-green-50 text-gray-700'} transition-colors duration-300`}>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-green-600' : 'bg-green-500'}`}>
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className={`font-bold text-xl ${theme === 'dark' ? 'text-white' : 'text-green-600'}`}>HealthAdvisory</span>
            </Link>
            <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
              Your trusted partner for health information, doctor consultations, and medication delivery.
            </p>
            <div className="flex space-x-4">
              <a href="#" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'}`} aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'}`} aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'}`} aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'}`} aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Home</Link>
              </li>
              <li>
                <Link to="/articles" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Articles</Link>
              </li>
              <li>
                <Link to="/consultation" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Consultations</Link>
              </li>
              <li>
                <Link to="/medication" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Medication</Link>
              </li>
              <li>
                <Link to="/contact" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Contact</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/consultation" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Online Consultation</Link>
              </li>
              <li>
                <Link to="/medication" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Medication Delivery</Link>
              </li>
              <li>
                <Link to="#" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Health Tips</Link>
              </li>
              <li>
                <Link to="#" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Emergency Care</Link>
              </li>
              <li>
                <Link to="#" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}>Mental Health</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 mt-1 flex-shrink-0" />
                <span>123 Health Street, Medical District, New York, NY 10001</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-2 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-2 flex-shrink-0" />
                <span>info@healthadvisory.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} HealthAdvisory. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;