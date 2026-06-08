import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { Clock, Award, ArrowRight, User } from 'lucide-react';

// Mock data for latest news and doctors
const latestNews = [
  { id: 1, title: 'New COVID-19 Variant: What You Need to Know', date: '2 hours ago' },
  { id: 2, title: 'The Benefits of Mediterranean Diet for Heart Health', date: '5 hours ago' },
  { id: 3, title: 'Mental Health Awareness Week: Join Our Webinar', date: '1 day ago' }
];

const topDoctors = [
  { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiology', rating: 4.9 },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurology', rating: 4.8 },
  { id: 3, name: 'Dr. Emily Wilson', specialty: 'Pediatrics', rating: 4.7 }
];

const Sidebar = () => {
  const { theme } = useTheme();
  
  return (
    <aside className={`${theme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-gray-700'} p-4 w-full md:w-80 lg:w-96 shadow-inner md:border-l transition-colors duration-300`}>
      <div className="mb-8">
        <h3 className="font-bold text-lg mb-4 flex items-center">
          <Clock size={20} className="mr-2" />
          Latest Health News
        </h3>
        <ul className="space-y-4">
          {latestNews.map((news) => (
            <li key={news.id}>
              <Link 
                to={`/articles/${news.id}`} 
                className={`block ${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} p-3 rounded-lg transition duration-200`}
              >
                <h4 className="font-medium">{news.title}</h4>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
                  {news.date}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <Link 
          to="/articles" 
          className="flex items-center text-sm mt-3 font-medium text-green-600 hover:text-green-700"
        >
          View all articles <ArrowRight size={16} className="ml-1" />
        </Link>
      </div>
      
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center">
          <Award size={20} className="mr-2" />
          Top Doctors
        </h3>
        <ul className="space-y-4">
          {topDoctors.map((doctor) => (
            <li key={doctor.id}>
              <Link 
                to={`/doctors/${doctor.id}`} 
                className={`block ${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} p-3 rounded-lg transition duration-200`}
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                    <User size={20} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">{doctor.name}</h4>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                      {doctor.specialty}
                    </p>
                  </div>
                </div>
                <div className="flex items-center mt-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(doctor.rating)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm ml-1">{doctor.rating}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <Link 
          to="/consultation" 
          className="flex items-center text-sm mt-3 font-medium text-green-600 hover:text-green-700"
        >
          Book a consultation <ArrowRight size={16} className="ml-1" />
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;