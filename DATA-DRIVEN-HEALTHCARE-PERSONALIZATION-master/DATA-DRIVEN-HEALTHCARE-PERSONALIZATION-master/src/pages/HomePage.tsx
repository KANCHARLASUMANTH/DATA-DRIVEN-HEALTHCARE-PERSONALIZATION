import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Brain, Settings as Lungs, Activity, User, Clock, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

// Mock data for health tips
const healthTips = [
  {
    id: 1,
    title: 'Stay Hydrated Throughout the Day',
    description: 'Drinking enough water is essential for your body to function properly. Aim for 8 glasses a day.',
    icon: <Activity size={24} className="text-blue-500" />,
    category: 'Daily Habits'
  },
  {
    id: 2,
    title: 'Improve Your Heart Health',
    description: 'Regular cardio exercise for 30 minutes a day can significantly reduce your risk of heart disease.',
    icon: <Heart size={24} className="text-red-500" />,
    category: 'Cardiovascular'
  },
  {
    id: 3,
    title: 'Boost Your Brain Function',
    description: 'Activities like reading, puzzles, and learning new skills help maintain cognitive function.',
    icon: <Brain size={24} className="text-purple-500" />,
    category: 'Mental Health'
  },
  {
    id: 4,
    title: 'Strengthen Your Lungs',
    description: 'Deep breathing exercises can improve lung capacity and reduce stress levels.',
    icon: <Lungs size={24} className="text-green-500" />,
    category: 'Respiratory'
  }
];

// Mock data for featured articles
const featuredArticles = [
  {
    id: 1,
    title: 'Understanding Blood Pressure Readings',
    excerpt: 'Learn how to interpret your blood pressure readings and what the numbers really mean for your health.',
    image: 'https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Dr. James Wilson',
    date: 'June 15, 2025',
    readTime: '5 min read',
    category: 'Heart Health'
  },
  {
    id: 2,
    title: 'The Science of Sleep: Why It Matters',
    excerpt: 'Discover the critical role of sleep in physical health, cognitive function, and emotional wellbeing.',
    image: 'https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Dr. Sarah Johnson',
    date: 'June 12, 2025',
    readTime: '7 min read',
    category: 'Mental Health'
  },
  {
    id: 3,
    title: 'Nutrition Myths Debunked',
    excerpt: 'Separating fact from fiction when it comes to diet advice and food choices for optimal health.',
    image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Dr. Emma Rodriguez',
    date: 'June 10, 2025',
    readTime: '6 min read',
    category: 'Nutrition'
  }
];

const HomePage = () => {
  const { theme } = useTheme();
  const [dailyTip, setDailyTip] = useState(healthTips[0]);
  
  // Change the daily tip every 24 hours
  useEffect(() => {
    const today = new Date();
    const tipIndex = today.getDate() % healthTips.length;
    setDailyTip(healthTips[tipIndex]);
  }, []);
  
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className={`relative rounded-2xl overflow-hidden ${theme === 'dark' ? 'bg-slate-700' : 'bg-gradient-to-r from-green-50 via-blue-50 to-sky-50'}`}>
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className={`text-4xl md:text-5xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Your Health Is Our Priority
            </h1>
            <p className={`text-lg md:text-xl mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              Get expert health advice, connect with healthcare professionals, and access medications all in one place. Your journey to better health starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/consultation" 
                className={`px-6 py-3 rounded-md font-medium ${theme === 'dark' ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'} text-white transition duration-200`}
              >
                Book a Consultation
              </Link>
              <Link 
                to="/articles" 
                className={`px-6 py-3 rounded-md font-medium ${theme === 'dark' ? 'bg-slate-600 hover:bg-slate-700 text-white' : 'bg-white hover:bg-gray-100 text-gray-800'} transition duration-200 border border-gray-200`}
              >
                Explore Health Articles
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-20 pointer-events-none">
          <svg width="400" height="400" viewBox="0 0 200 200">
            <path fill="#4ADE80" d="M45.3,-49.5C56.9,-35.1,63.2,-17.6,65.7,2.5C68.2,22.5,67,45.1,55.6,56.8C44.1,68.6,22.1,69.5,1.7,67.9C-18.6,66.2,-37.2,61.9,-51.5,50.1C-65.7,38.3,-75.7,19.1,-75.1,0.6C-74.5,-18,-63.4,-36,-48.3,-50.4C-33.3,-64.7,-16.6,-75.5,0.6,-76.1C17.8,-76.8,35.6,-67.3,45.3,-49.5Z" transform="translate(100 100)" />
          </svg>
        </div>
      </section>

      {/* Daily Health Tip */}
      <section>
        <div className={`rounded-xl p-6 ${theme === 'dark' ? 'bg-slate-700' : 'bg-green-50'}`}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="mb-4 md:mb-0">
              <h2 className={`text-xl font-semibold flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                <Clock className="mr-2" /> Daily Health Tip
              </h2>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Updated {new Date().toLocaleDateString()}
              </p>
            </div>
            <Link 
              to="/articles" 
              className="flex items-center text-sm font-medium text-green-600 hover:text-green-700 group"
            >
              View all health tips
              <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className={`mt-6 p-5 rounded-lg ${theme === 'dark' ? 'bg-slate-600' : 'bg-white'} shadow-sm`}>
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className={`flex-shrink-0 w-12 h-12 rounded-full ${theme === 'dark' ? 'bg-slate-500' : 'bg-green-100'} flex items-center justify-center`}>
                {dailyTip.icon}
              </div>
              <div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${theme === 'dark' ? 'bg-slate-700 text-gray-300' : 'bg-green-100 text-green-800'}`}>
                  {dailyTip.category}
                </span>
                <h3 className={`text-lg font-medium mt-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{dailyTip.title}</h3>
                <p className={`mt-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{dailyTip.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section>
        <div className="text-center mb-12">
          <h2 className={`text-3xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Our Services</h2>
          <p className={`max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Comprehensive healthcare solutions designed to meet your needs and improve your wellbeing.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className={`rounded-xl p-6 ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white hover:bg-green-50'} shadow-sm transition duration-300 group`}>
            <div className={`w-14 h-14 rounded-lg ${theme === 'dark' ? 'bg-blue-900' : 'bg-blue-100'} flex items-center justify-center mb-4`}>
              <User size={28} className="text-blue-600" />
            </div>
            <h3 className={`text-xl font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Doctor Consultations</h3>
            <p className={`mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Connect with experienced healthcare professionals through secure video consultations from the comfort of your home.
            </p>
            <Link 
              to="/consultation" 
              className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 group"
            >
              Book a consultation
              <ArrowUpRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className={`rounded-xl p-6 ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white hover:bg-green-50'} shadow-sm transition duration-300 group`}>
            <div className={`w-14 h-14 rounded-lg ${theme === 'dark' ? 'bg-red-900' : 'bg-red-100'} flex items-center justify-center mb-4`}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-red-600">
                <path d="M16 8H8V16H16V8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 8H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 8H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 16H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 16H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 3V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 16V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className={`text-xl font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Medication Delivery</h3>
            <p className={`mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Get your prescriptions and over-the-counter medications delivered to your doorstep with our fast and reliable service.
            </p>
            <Link 
              to="/medication" 
              className="flex items-center text-sm font-medium text-red-600 hover:text-red-700 group"
            >
              Order medication
              <ArrowUpRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className={`rounded-xl p-6 ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white hover:bg-green-50'} shadow-sm transition duration-300 group`}>
            <div className={`w-14 h-14 rounded-lg ${theme === 'dark' ? 'bg-purple-900' : 'bg-purple-100'} flex items-center justify-center mb-4`}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-purple-600">
                <path d="M9 12H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 12C3 13.1819 3 14.2357 3 15.2493C3 18.7894 3 20.5595 4.2202 21.7797C5.4405 23 7.21053 23 10.7506 23C11.7643 23 12.8181 23 14 23C17.5395 23 19.3095 23 20.5297 21.7797C21.75 20.5595 21.75 18.7894 21.75 15.2493C21.75 14.2357 21.75 13.1819 21.75 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10.1291 1.88745C11.1844 1.30346 12.8156 1.30346 13.8709 1.88745L18.4818 4.31607C19.5371 4.90007 20 5.96359 20 7.13205V12.5C20 12.5 16.5 14 12 14C7.5 14 4 12.5 4 12.5V7.13205C4 5.96359 4.46289 4.90007 5.51823 4.31607L10.1291 1.88745Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className={`text-xl font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Health Articles</h3>
            <p className={`mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Explore our extensive library of expert-written articles, health tips, and the latest medical research.
            </p>
            <Link 
              to="/articles" 
              className="flex items-center text-sm font-medium text-purple-600 hover:text-purple-700 group"
            >
              Read articles
              <ArrowUpRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Featured Articles</h2>
          <Link 
            to="/articles" 
            className="flex items-center text-sm font-medium text-green-600 hover:text-green-700 mt-2 md:mt-0"
          >
            View all articles <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredArticles.map((article) => (
            <div 
              key={article.id} 
              className={`rounded-xl overflow-hidden shadow-sm transition-transform duration-300 hover:-translate-y-1 ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'}`}
            >
              <Link to={`/articles/${article.id}`}>
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-48 object-cover"
                />
              </Link>
              <div className="p-5">
                <div className="flex items-center mb-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${theme === 'dark' ? 'bg-slate-600 text-green-400' : 'bg-green-100 text-green-800'}`}>
                    {article.category}
                  </span>
                </div>
                <Link to={`/articles/${article.id}`}>
                  <h3 className={`text-lg font-semibold mb-2 hover:text-green-600 transition-colors ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {article.title}
                  </h3>
                </Link>
                <p className={`mb-4 line-clamp-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    <span>{article.date}</span> · <span>{article.readTime}</span>
                  </div>
                  <Link 
                    to={`/articles/${article.id}`}
                    className="text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    Read more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={`rounded-2xl overflow-hidden ${theme === 'dark' ? 'bg-slate-700' : 'bg-gradient-to-r from-blue-500 to-green-500'}`}>
        <div className="container mx-auto px-6 py-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Ready to take control of your health?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of others who have already improved their wellbeing with our expert guidance and services.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/auth" 
              className="px-6 py-3 rounded-md font-medium bg-white text-blue-600 hover:bg-gray-100 transition duration-200"
            >
              Create an Account
            </Link>
            <Link 
              to="/contact" 
              className="px-6 py-3 rounded-md font-medium bg-transparent hover:bg-white/10 text-white border border-white transition duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;