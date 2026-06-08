import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

// Mock data for articles
const articles = [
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
  },
  {
    id: 4,
    title: 'Exercise and Aging: Staying Active in Your Senior Years',
    excerpt: 'How to maintain physical fitness, strength, and mobility as you age with safe and effective exercise strategies.',
    image: 'https://images.pexels.com/photos/7991662/pexels-photo-7991662.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Dr. Robert Chen',
    date: 'June 8, 2025',
    readTime: '8 min read',
    category: 'Fitness'
  },
  {
    id: 5,
    title: 'Managing Seasonal Allergies Naturally',
    excerpt: 'Natural remedies and lifestyle changes that can help minimize symptoms and provide relief during allergy season.',
    image: 'https://images.pexels.com/photos/67871/daisy-flower-spring-marguerite-67871.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Dr. Lisa Thompson',
    date: 'June 5, 2025',
    readTime: '5 min read',
    category: 'Alternative Medicine'
  },
  {
    id: 6,
    title: 'The Link Between Gut Health and Immunity',
    excerpt: 'Exploring the connection between your digestive system and your immune function, with tips for a healthier gut.',
    image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Dr. Michael Park',
    date: 'June 3, 2025',
    readTime: '6 min read',
    category: 'Nutrition'
  },
  {
    id: 7,
    title: 'Digital Detox: Benefits for Mental Health',
    excerpt: 'Why taking breaks from technology is important and practical strategies for reducing screen time.',
    image: 'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Dr. Olivia Martinez',
    date: 'June 1, 2025',
    readTime: '4 min read',
    category: 'Mental Health'
  },
  {
    id: 8,
    title: 'Heart Disease Prevention: Key Lifestyle Changes',
    excerpt: 'Evidence-based approaches to reducing your risk of cardiovascular disease through diet, exercise, and stress management.',
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    author: 'Dr. James Wilson',
    date: 'May 29, 2025',
    readTime: '7 min read',
    category: 'Heart Health'
  }
];

// All categories from articles
const categories = [...new Set(articles.map(article => article.category))];

const ArticlesPage = () => {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Filter articles based on search query and selected category
  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '' || article.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div>
      <section className={`mb-12 rounded-xl p-8 ${theme === 'dark' ? 'bg-slate-700' : 'bg-gradient-to-r from-green-50 to-blue-50'}`}>
        <div className="max-w-3xl">
          <h1 className={`text-3xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Health Articles & Resources
          </h1>
          <p className={`text-lg mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Expert-authored content to help you make informed decisions about your health and wellbeing.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Search size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
              </div>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 rounded-md ${
                  theme === 'dark' 
                    ? 'bg-slate-800 text-white placeholder-gray-400 border-slate-600'
                    : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300'
                } border focus:outline-none focus:ring-2 focus:ring-green-500`}
              />
            </div>
            
            <div className="relative">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex items-center px-4 py-2 rounded-md ${
                  theme === 'dark'
                    ? 'bg-slate-800 text-white hover:bg-slate-700'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border border-gray-300 transition duration-200`}
              >
                <Filter size={20} className="mr-2" />
                Filter
              </button>
              
              {isFilterOpen && (
                <div className={`absolute right-0 mt-2 w-60 rounded-md shadow-lg z-10 ${
                  theme === 'dark' ? 'bg-slate-800' : 'bg-white'
                } ring-1 ring-black ring-opacity-5`}>
                  <div className="py-2">
                    <p className={`px-4 py-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                      Categories
                    </p>
                    <button
                      onClick={() => {
                        setSelectedCategory('');
                        setIsFilterOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm ${
                        selectedCategory === ''
                          ? theme === 'dark' ? 'bg-slate-700 text-white' : 'bg-gray-100 text-gray-900'
                          : theme === 'dark' ? 'text-gray-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      All Categories
                    </button>
                    {categories.map(category => (
                      <button
                        key={category}
                        onClick={() => {
                          setSelectedCategory(category);
                          setIsFilterOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm ${
                          selectedCategory === category
                            ? theme === 'dark' ? 'bg-slate-700 text-white' : 'bg-gray-100 text-gray-900'
                            : theme === 'dark' ? 'text-gray-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      
      {selectedCategory && (
        <div className="mb-6 flex items-center">
          <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Filtered by:
          </span>
          <span className={`ml-2 px-3 py-1 text-sm rounded-full ${
            theme === 'dark' ? 'bg-slate-700 text-white' : 'bg-green-100 text-green-800'
          } flex items-center`}>
            {selectedCategory}
            <button
              onClick={() => setSelectedCategory('')}
              className="ml-2 text-xs"
              aria-label="Clear category filter"
            >
              ✕
            </button>
          </span>
        </div>
      )}
      
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div 
              key={article.id} 
              className={`rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'}`}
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
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    theme === 'dark' ? 'bg-slate-600 text-green-400' : 'bg-green-100 text-green-800'
                  }`}>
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
                    className="text-green-600 hover:text-green-700 text-sm font-medium group flex items-center"
                  >
                    Read more
                    <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={`text-center py-12 ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} rounded-xl shadow-sm`}>
          <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            No articles found matching your search.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('');
            }}
            className={`mt-4 px-4 py-2 rounded-md ${
              theme === 'dark' ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'
            } text-white transition duration-200`}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ArticlesPage;