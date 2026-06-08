import { useState } from 'react';
import { MapPin, Phone, Mail, MessageSquare, User, Send } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ContactPage = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      setIsSubmitting(false);
      return;
    }
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };
  
  return (
    <div className="max-w-6xl mx-auto">
      <section className={`rounded-xl overflow-hidden mb-12 ${theme === 'dark' ? 'bg-slate-700' : 'bg-gradient-to-r from-green-50 to-blue-50'}`}>
        <div className="p-8 md:p-12">
          <h1 className={`text-3xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Contact Us
          </h1>
          <p className={`text-lg max-w-2xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Have questions about our services or need health advice? Our team of experts is here to help. Fill out the form below or use our contact information to get in touch.
          </p>
        </div>
      </section>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className={`rounded-xl p-6 text-center ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
          <div className="flex justify-center mb-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-slate-600' : 'bg-green-100'}`}>
              <MapPin size={24} className="text-green-600" />
            </div>
          </div>
          <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Our Location</h3>
          <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
            123 Health Street<br />
            Medical District<br />
            New York, NY 10001
          </p>
        </div>
        
        <div className={`rounded-xl p-6 text-center ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
          <div className="flex justify-center mb-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-slate-600' : 'bg-green-100'}`}>
              <Phone size={24} className="text-green-600" />
            </div>
          </div>
          <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Phone Number</h3>
          <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
            Main: +1 (555) 123-4567<br />
            Support: +1 (555) 765-4321<br />
            Emergency: +1 (555) 911-0000
          </p>
        </div>
        
        <div className={`rounded-xl p-6 text-center ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
          <div className="flex justify-center mb-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-slate-600' : 'bg-green-100'}`}>
              <Mail size={24} className="text-green-600" />
            </div>
          </div>
          <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Email Address</h3>
          <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
            info@healthadvisory.com<br />
            support@healthadvisory.com<br />
            appointments@healthadvisory.com
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div>
          <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Send Us a Message
          </h2>
          
          {isSubmitted ? (
            <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-green-900' : 'bg-green-100'}`}>
              <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-green-800'}`}>
                Thank you for contacting us!
              </h3>
              <p className={theme === 'dark' ? 'text-green-100' : 'text-green-700'}>
                We've received your message and will get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className={`p-4 rounded-md ${theme === 'dark' ? 'bg-red-900 text-red-100' : 'bg-red-100 text-red-700'}`}>
                  {error}
                </div>
              )}
              
              <div>
                <label htmlFor="name" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Your Name*
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <User size={20} className={theme === 'dark' ? 'text-gray-500' : 'text-gray-400'} />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`pl-10 w-full p-3 rounded-md ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                        : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                    } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Your Email*
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Mail size={20} className={theme === 'dark' ? 'text-gray-500' : 'text-gray-400'} />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`pl-10 w-full p-3 rounded-md ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                        : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                    } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                    placeholder="johndoe@example.com"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-md ${
                    theme === 'dark'
                      ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                      : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                  } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                >
                  <option value="">Select a subject</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Appointment Request">Appointment Request</option>
                  <option value="Medication Delivery">Medication Delivery</option>
                  <option value="Medical Advice">Medical Advice</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Your Message*
                </label>
                <div className="relative">
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <MessageSquare size={20} className={theme === 'dark' ? 'text-gray-500' : 'text-gray-400'} />
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`pl-10 w-full p-3 rounded-md ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-white border-slate-600 focus:border-green-500'
                        : 'bg-white text-gray-900 border-gray-300 focus:border-green-500'
                    } border focus:outline-none focus:ring-2 focus:ring-green-500`}
                    placeholder="How can we help you?"
                    required
                  />
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`flex items-center justify-center w-full p-3 rounded-md ${
                  theme === 'dark'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-green-500 hover:bg-green-600'
                } text-white transition duration-200`}
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </div>
                ) : (
                  <>
                    <Send size={20} className="mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
        
        <div>
          <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Our Location
          </h2>
          
          <div className="rounded-xl overflow-hidden h-96 border-4 border-white shadow-lg">
            {/* For demo purposes, embedding a placeholder map */}
            <div className="w-full h-full bg-gray-300 flex items-center justify-center">
              <div className="text-center p-6">
                <MapPin size={48} className="mx-auto mb-4 text-gray-600" />
                <p className="text-gray-700 font-medium">Interactive Map</p>
                <p className="text-gray-500 text-sm">123 Health Street, Medical District, New York, NY 10001</p>
              </div>
            </div>
          </div>
          
          <div className={`mt-6 p-6 rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
            <h3 className={`text-xl font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Business Hours
            </h3>
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>Monday - Friday</span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>8:00 AM - 7:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>Saturday</span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>9:00 AM - 5:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>Sunday</span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Closed</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <section className={`rounded-xl p-8 text-center ${theme === 'dark' ? 'bg-slate-700' : 'bg-blue-50'} mb-8`}>
        <h2 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Need Immediate Assistance?
        </h2>
        <p className={`mb-6 max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
          Our support team is available to help you with any urgent questions or concerns you may have.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="tel:+15551234567" 
            className={`px-6 py-3 rounded-md font-medium ${
              theme === 'dark'
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-green-500 hover:bg-green-600'
            } text-white transition duration-200 flex items-center justify-center`}
          >
            <Phone size={20} className="mr-2" />
            Call Now
          </a>
          <a 
            href="mailto:support@healthadvisory.com" 
            className={`px-6 py-3 rounded-md font-medium ${
              theme === 'dark'
                ? 'bg-slate-600 hover:bg-slate-700 text-white'
                : 'bg-white hover:bg-gray-100 text-gray-800'
            } transition duration-200 border border-gray-200 flex items-center justify-center`}
          >
            <Mail size={20} className="mr-2" />
            Email Support
          </a>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;