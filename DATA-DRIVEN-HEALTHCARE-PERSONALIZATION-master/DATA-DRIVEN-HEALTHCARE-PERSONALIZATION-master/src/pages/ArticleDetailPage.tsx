import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, User, Heart, Share2, Bookmark, MessageCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

// Mock article data
const articleData = {
  id: 1,
  title: 'Understanding Blood Pressure Readings',
  content: `
    <p>Blood pressure is one of the most important indicators of heart health. It is the force of blood pushing against the walls of your arteries as your heart pumps blood. If this pressure rises and stays high over time, it can damage your heart and lead to serious health problems.</p>
    
    <h2>What Do the Numbers Mean?</h2>
    
    <p>Blood pressure is measured using two numbers:</p>
    
    <ul>
      <li><strong>Systolic pressure (the top number)</strong> - This is the pressure when your heart beats and pushes blood through your arteries.</li>
      <li><strong>Diastolic pressure (the bottom number)</strong> - This is the pressure when your heart rests between beats.</li>
    </ul>
    
    <p>Blood pressure numbers of less than 120/80 mm Hg are considered within the normal range. If your results fall into this category, stick with heart-healthy habits like following a balanced diet and getting regular exercise.</p>
    
    <h2>Blood Pressure Categories</h2>
    
    <p>Blood pressure readings fall into four general categories:</p>
    
    <ul>
      <li><strong>Normal blood pressure</strong>: Below 120/80 mm Hg</li>
      <li><strong>Elevated blood pressure</strong>: Systolic between 120-129 and diastolic less than 80</li>
      <li><strong>Stage 1 hypertension</strong>: Systolic between 130-139 or diastolic between 80-89</li>
      <li><strong>Stage 2 hypertension</strong>: Systolic at least 140 or diastolic at least 90 mm Hg</li>
    </ul>
    
    <h2>Measuring Your Blood Pressure at Home</h2>
    
    <p>Regular blood pressure monitoring at home can help you keep track of your progress and alert you to potential health complications. Many home blood pressure monitors are available for purchase.</p>
    
    <p>Here are some tips for measuring your blood pressure correctly:</p>
    
    <ul>
      <li>Avoid caffeine, smoking, and exercise for at least 30 minutes before measuring</li>
      <li>Empty your bladder and sit quietly for 5 minutes</li>
      <li>Sit with your back straight and supported and your feet flat on the floor</li>
      <li>Support your arm on a flat surface with the upper arm at heart level</li>
      <li>Place the bottom of the cuff above the bend of your elbow</li>
      <li>Take two or three readings 1 minute apart and record the results</li>
    </ul>
    
    <h2>When to See a Doctor</h2>
    
    <p>If your blood pressure readings consistently show high blood pressure, consult your doctor. They may recommend lifestyle changes, medication, or both to help lower your blood pressure.</p>
    
    <p>If you're already taking medication for high blood pressure, regular home monitoring can help determine if your treatment is working or needs adjustment.</p>
    
    <p>Remember that a single high reading doesn't necessarily mean you have high blood pressure. However, if you continue to get high readings, consult with your healthcare provider.</p>
  `,
  image: 'https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  author: 'Dr. James Wilson',
  authorImage: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  authorBio: 'Dr. James Wilson is a cardiologist with over 15 years of experience specializing in cardiovascular health and hypertension management.',
  date: 'June 15, 2025',
  readTime: '5 min read',
  category: 'Heart Health',
  tags: ['Blood Pressure', 'Heart Health', 'Hypertension', 'Cardiovascular']
};

// Mock related articles
const relatedArticles = [
  {
    id: 8,
    title: 'Heart Disease Prevention: Key Lifestyle Changes',
    excerpt: 'Evidence-based approaches to reducing your risk of cardiovascular disease.',
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Heart Health'
  },
  {
    id: 2,
    title: 'The Science of Sleep: Why It Matters',
    excerpt: 'Discover the critical role of sleep in physical health and cognitive function.',
    image: 'https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Mental Health'
  },
  {
    id: 5,
    title: 'Managing Seasonal Allergies Naturally',
    excerpt: 'Natural remedies and lifestyle changes that can help minimize symptoms.',
    image: 'https://images.pexels.com/photos/67871/pexels-photo-67871.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Alternative Medicine'
  }
];

const ArticleDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { theme } = useTheme();
  const [article, setArticle] = useState(articleData);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  
  useEffect(() => {
    // Fetch article data based on ID (mock implementation)
    // In a real app, this would be an API call
    setArticle(articleData);
    
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, [id]);
  
  if (!article) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className={`text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>Loading article...</p>
      </div>
    );
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      <Link 
        to="/articles" 
        className={`inline-flex items-center mb-8 ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}
      >
        <ArrowLeft size={18} className="mr-2" /> Back to Articles
      </Link>
      
      <article>
        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center mb-4">
            <span className={`text-sm font-medium px-3 py-1 rounded-full ${theme === 'dark' ? 'bg-slate-700 text-green-400' : 'bg-green-100 text-green-800'}`}>
              {article.category}
            </span>
          </div>
          
          <h1 className={`text-3xl md:text-4xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                <img src={article.authorImage} alt={article.author} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{article.author}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                <Calendar size={18} className={`mr-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{article.date}</span>
              </div>
              
              <div className="flex items-center">
                <Clock size={18} className={`mr-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{article.readTime}</span>
              </div>
            </div>
          </div>
        </header>
        
        {/* Featured Image */}
        <div className="mb-8 rounded-xl overflow-hidden">
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-auto max-h-96 object-cover"
          />
        </div>
        
        {/* Article Content */}
        <div 
          className={`prose max-w-none mb-10 ${theme === 'dark' ? 'prose-invert' : ''}`}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
        
        {/* Article Tags */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag, index) => (
              <Link 
                key={index} 
                to={`/articles?tag=${tag}`}
                className={`text-sm px-3 py-1 rounded-full ${
                  theme === 'dark' 
                    ? 'bg-slate-700 text-gray-300 hover:bg-slate-600' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                } transition duration-200`}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
        
        {/* Article Actions */}
        <div className={`flex justify-between items-center py-4 border-t border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'} mb-8`}>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center gap-1 p-2 rounded-md transition duration-200 ${
                isLiked 
                  ? 'text-red-500' 
                  : theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
              }`}
              aria-label={isLiked ? 'Unlike' : 'Like'}
            >
              <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
              <span>Like</span>
            </button>
            
            <button 
              className={`flex items-center gap-1 p-2 rounded-md ${
                theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
              } transition duration-200`}
              aria-label="Comment"
            >
              <MessageCircle size={20} />
              <span>Comment</span>
            </button>
          </div>
          
          <div className="flex gap-2">
            <button 
              className={`p-2 rounded-md ${
                theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
              } transition duration-200`}
              aria-label="Share"
            >
              <Share2 size={20} />
            </button>
            
            <button 
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-2 rounded-md transition duration-200 ${
                isBookmarked 
                  ? 'text-blue-500' 
                  : theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
              }`}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
            >
              <Bookmark size={20} fill={isBookmarked ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
        
        {/* Author Bio */}
        <div className={`p-6 rounded-xl mb-10 ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
              <img src={article.authorImage} alt={article.author} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>About {article.author}</h3>
              <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>{article.authorBio}</p>
            </div>
          </div>
        </div>
        
        {/* Related Articles */}
        <div className="mb-10">
          <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>You might also like</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((article) => (
              <Link 
                key={article.id} 
                to={`/articles/${article.id}`}
                className={`block rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'}`}
              >
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    theme === 'dark' ? 'bg-slate-600 text-green-400' : 'bg-green-100 text-green-800'
                  } mb-2 inline-block`}>
                    {article.category}
                  </span>
                  <h3 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {article.title}
                  </h3>
                  <p className={`text-sm line-clamp-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export default ArticleDetailPage;