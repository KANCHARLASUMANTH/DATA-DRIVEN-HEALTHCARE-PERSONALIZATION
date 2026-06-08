import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { Calendar, Clock, MapPin, Phone, Mail, Star, Award, BookOpen, Heart, ArrowRight } from 'lucide-react';

// Mock doctor data
const doctorsData = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    rating: 4.9,
    reviews: 124,
    experience: '15 years',
    education: [
      { degree: 'MD', institution: 'Harvard Medical School', year: '2010' },
      { degree: 'Residency in Internal Medicine', institution: 'Massachusetts General Hospital', year: '2013' },
      { degree: 'Fellowship in Cardiology', institution: 'Johns Hopkins Hospital', year: '2016' }
    ],
    bio: 'Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience in treating cardiovascular diseases. She specializes in preventive cardiology, heart failure, and women\'s heart health. Her patient-centered approach focuses on lifestyle modifications alongside medical treatments to improve heart health and overall wellbeing.',
    image: 'https://images.pexels.com/photos/5214995/pexels-photo-5214995.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    location: 'New York, NY',
    phone: '+1 (555) 123-4567',
    email: 'dr.sarah@healthadvisory.com',
    languages: ['English', 'Spanish'],
    specializations: ['Preventive Cardiology', 'Heart Failure', 'Women\'s Heart Health', 'Cardiac Rehabilitation'],
    availability: [
      { date: '2025-06-22', slots: ['10:00 AM', '1:30 PM', '4:00 PM'] },
      { date: '2025-06-23', slots: ['9:30 AM', '11:00 AM', '3:30 PM'] },
      { date: '2025-06-24', slots: ['10:30 AM', '2:00 PM', '5:00 PM'] }
    ],
    publications: [
      { title: 'Recent Advances in Heart Failure Treatment', journal: 'Journal of Cardiology', year: '2023' },
      { title: 'Women and Cardiovascular Disease: Gender Disparities in Treatment', journal: 'American Heart Journal', year: '2022' },
      { title: 'The Role of Lifestyle Modifications in Preventing Heart Disease', journal: 'Preventive Medicine', year: '2021' }
    ]
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Neurology',
    rating: 4.8,
    reviews: 98,
    experience: '12 years',
    education: [
      { degree: 'MD', institution: 'Stanford University School of Medicine', year: '2013' },
      { degree: 'Residency in Neurology', institution: 'UCSF Medical Center', year: '2017' },
      { degree: 'Fellowship in Neurophysiology', institution: 'Mayo Clinic', year: '2019' }
    ],
    bio: 'Dr. Michael Chen is a neurologist specializing in neurodegenerative disorders, headaches, and movement disorders. With 12 years of experience, he incorporates the latest research and treatments to help patients with complex neurological conditions. He is committed to providing personalized, compassionate care to improve quality of life for those with neurological disorders.',
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    location: 'San Francisco, CA',
    phone: '+1 (555) 234-5678',
    email: 'dr.chen@healthadvisory.com',
    languages: ['English', 'Mandarin'],
    specializations: ['Neurodegenerative Disorders', 'Headaches', 'Movement Disorders', 'Electrodiagnostic Medicine'],
    availability: [
      { date: '2025-06-22', slots: ['9:00 AM', '11:30 AM', '3:00 PM'] },
      { date: '2025-06-23', slots: ['10:30 AM', '1:00 PM', '4:30 PM'] },
      { date: '2025-06-24', slots: ['9:30 AM', '12:00 PM', '2:30 PM'] }
    ],
    publications: [
      { title: 'Biomarkers for Early Detection of Alzheimer\'s Disease', journal: 'Neurology Today', year: '2023' },
      { title: 'Novel Approaches to Migraine Prevention', journal: 'Headache Medicine', year: '2022' },
      { title: 'Deep Brain Stimulation for Movement Disorders', journal: 'Journal of Neurophysiology', year: '2021' }
    ]
  },
  {
    id: 3,
    name: 'Dr. Emily Wilson',
    specialty: 'Pediatrics',
    rating: 4.7,
    reviews: 112,
    experience: '10 years',
    education: [
      { degree: 'MD', institution: 'Columbia University College of Physicians and Surgeons', year: '2015' },
      { degree: 'Residency in Pediatrics', institution: 'Children\'s Hospital of Philadelphia', year: '2018' },
      { degree: 'Fellowship in Pediatric Infectious Diseases', institution: 'Boston Children\'s Hospital', year: '2020' }
    ],
    bio: 'Dr. Emily Wilson is a pediatrician with a special interest in childhood infectious diseases, developmental pediatrics, and preventive care. With a warm and friendly approach, she works closely with families to ensure children receive comprehensive care throughout their development. Dr. Wilson is passionate about early childhood health education and vaccine advocacy.',
    image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    location: 'Boston, MA',
    phone: '+1 (555) 345-6789',
    email: 'dr.wilson@healthadvisory.com',
    languages: ['English', 'French'],
    specializations: ['Pediatric Infectious Diseases', 'Developmental Pediatrics', 'Preventive Care', 'Adolescent Medicine'],
    availability: [
      { date: '2025-06-22', slots: ['10:00 AM', '12:30 PM', '3:00 PM'] },
      { date: '2025-06-23', slots: ['9:00 AM', '11:30 AM', '2:00 PM'] },
      { date: '2025-06-24', slots: ['10:30 AM', '1:00 PM', '4:00 PM'] }
    ],
    publications: [
      { title: 'Vaccination Hesitancy Among Parents: Addressing Concerns Through Education', journal: 'Pediatrics', year: '2023' },
      { title: 'Digital Media Use and Its Impact on Child Development', journal: 'Journal of Developmental Pediatrics', year: '2022' },
      { title: 'Emerging Infectious Diseases in the Pediatric Population', journal: 'Infectious Disease Journal', year: '2021' }
    ]
  }
];

const DoctorProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  const { theme } = useTheme();
  const [doctor, setDoctor] = useState<typeof doctorsData[0] | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'about' | 'education' | 'publications'>('about');
  
  useEffect(() => {
    // Find doctor by ID
    const foundDoctor = doctorsData.find(d => d.id === Number(id));
    if (foundDoctor) {
      setDoctor(foundDoctor);
      // Select the first available date by default
      if (foundDoctor.availability && foundDoctor.availability.length > 0) {
        setSelectedDate(foundDoctor.availability[0].date);
      }
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
  }, [id]);
  
  if (!doctor) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className={`text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>Loading doctor profile...</p>
      </div>
    );
  }
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };
  
  return (
    <div className="max-w-5xl mx-auto">
      <Link 
        to="/consultation" 
        className={`inline-flex items-center mb-8 ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
          <path d="M19 12H5"></path>
          <path d="M12 19l-7-7 7-7"></path>
        </svg>
        Back to Consultations
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Doctor Profile Sidebar */}
        <div>
          <div className={`rounded-xl overflow-hidden shadow-sm ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} mb-6`}>
            <div className="relative h-64">
              <img 
                src={doctor.image} 
                alt={doctor.name} 
                className="w-full h-full object-cover"
              />
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full ${
                theme === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'
              } flex items-center text-sm font-medium`}>
                <Star size={16} className="mr-1" fill="currentColor" stroke="none" />
                {doctor.rating}
              </div>
            </div>
            
            <div className="p-5">
              <h1 className={`text-xl font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{doctor.name}</h1>
              <p className={`mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{doctor.specialty}</p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-start">
                  <MapPin size={18} className={`mr-2 mt-0.5 flex-shrink-0 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{doctor.location}</span>
                </div>
                <div className="flex items-start">
                  <Phone size={18} className={`mr-2 mt-0.5 flex-shrink-0 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{doctor.phone}</span>
                </div>
                <div className="flex items-start">
                  <Mail size={18} className={`mr-2 mt-0.5 flex-shrink-0 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{doctor.email}</span>
                </div>
                <div className="flex items-start">
                  <Award size={18} className={`mr-2 mt-0.5 flex-shrink-0 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{doctor.experience} of experience</span>
                </div>
              </div>
              
              <Link
                to={`/consultation`}
                className={`block w-full py-2 text-center rounded-md ${
                  theme === 'dark'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-green-500 hover:bg-green-600'
                } text-white transition duration-200`}
              >
                Book Consultation
              </Link>
            </div>
          </div>
          
          <div className={`rounded-xl p-5 ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
            <h2 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Specializations</h2>
            <div className="flex flex-wrap gap-2">
              {doctor.specializations.map((specialization, index) => (
                <span 
                  key={index} 
                  className={`text-sm px-3 py-1 rounded-full ${
                    theme === 'dark' ? 'bg-slate-600 text-gray-200' : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {specialization}
                </span>
              ))}
            </div>
            
            <h2 className={`text-lg font-semibold mb-4 mt-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Languages</h2>
            <div className="flex flex-wrap gap-2">
              {doctor.languages.map((language, index) => (
                <span 
                  key={index} 
                  className={`text-sm px-3 py-1 rounded-full ${
                    theme === 'dark' ? 'bg-slate-600 text-gray-200' : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {language}
                </span>
              ))}
            </div>
            
            <h2 className={`text-lg font-semibold mb-4 mt-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Reviews</h2>
            <div className="flex items-center mb-2">
              <div className="flex mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    className="text-yellow-400 mr-0.5" 
                    fill={i < Math.floor(doctor.rating) ? "currentColor" : "none"} 
                    stroke="currentColor"
                  />
                ))}
              </div>
              <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{doctor.rating}</span>
              <span className={`text-sm ml-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>({doctor.reviews} reviews)</span>
            </div>
          </div>
        </div>
        
        {/* Doctor Details Main Content */}
        <div className="md:col-span-2">
          <div className={`rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm overflow-hidden mb-8`}>
            <div className={`border-b ${theme === 'dark' ? 'border-gray-600' : 'border-gray-200'}`}>
              <nav className="flex">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`px-6 py-4 text-center flex-1 font-medium border-b-2 ${
                    activeTab === 'about'
                      ? theme === 'dark' 
                        ? 'border-green-500 text-white'
                        : 'border-green-500 text-gray-900'
                      : theme === 'dark'
                        ? 'border-transparent text-gray-400 hover:text-gray-300'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                  } transition duration-200`}
                >
                  About
                </button>
                <button
                  onClick={() => setActiveTab('education')}
                  className={`px-6 py-4 text-center flex-1 font-medium border-b-2 ${
                    activeTab === 'education'
                      ? theme === 'dark' 
                        ? 'border-green-500 text-white'
                        : 'border-green-500 text-gray-900'
                      : theme === 'dark'
                        ? 'border-transparent text-gray-400 hover:text-gray-300'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                  } transition duration-200`}
                >
                  Education
                </button>
                <button
                  onClick={() => setActiveTab('publications')}
                  className={`px-6 py-4 text-center flex-1 font-medium border-b-2 ${
                    activeTab === 'publications'
                      ? theme === 'dark' 
                        ? 'border-green-500 text-white'
                        : 'border-green-500 text-gray-900'
                      : theme === 'dark'
                        ? 'border-transparent text-gray-400 hover:text-gray-300'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                  } transition duration-200`}
                >
                  Publications
                </button>
              </nav>
            </div>
            
            <div className="p-6">
              {activeTab === 'about' && (
                <div>
                  <h2 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>About {doctor.name}</h2>
                  <p className={`mb-6 leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {doctor.bio}
                  </p>
                  
                  <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-50'}`}>
                    <div className="flex items-start mb-2">
                      <Heart size={20} className={`mr-2 mt-0.5 flex-shrink-0 ${theme === 'dark' ? 'text-red-400' : 'text-red-500'}`} />
                      <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        Why patients choose {doctor.name.split(' ')[0]}
                      </h3>
                    </div>
                    <ul className={`space-y-2 pl-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                      <li className="list-disc">Personalized treatment plans tailored to each patient's needs</li>
                      <li className="list-disc">Stays current with the latest medical research and advancements</li>
                      <li className="list-disc">Takes time to listen and address all patient concerns</li>
                      <li className="list-disc">Clear and compassionate communication style</li>
                    </ul>
                  </div>
                </div>
              )}
              
              {activeTab === 'education' && (
                <div>
                  <h2 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Education & Training</h2>
                  <div className="space-y-6">
                    {doctor.education.map((edu, index) => (
                      <div key={index} className="flex">
                        <div className={`mt-1 w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                          theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'
                        } mr-4`}>
                          <BookOpen size={16} className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} />
                        </div>
                        <div>
                          <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{edu.degree}</h3>
                          <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{edu.institution}</p>
                          <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{edu.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {activeTab === 'publications' && (
                <div>
                  <h2 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Research & Publications</h2>
                  <div className={`space-y-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {doctor.publications.map((pub, index) => (
                      <div key={index} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-50'}`}>
                        <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{pub.title}</h3>
                        <p className="mt-1">{pub.journal} • {pub.year}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Availability Section */}
          <div className={`rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm p-6`}>
            <h2 className={`text-xl font-semibold mb-6 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Calendar size={20} className="mr-2" /> Available Appointments
            </h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {doctor.availability.map((avail) => (
                  <button
                    key={avail.date}
                    onClick={() => setSelectedDate(avail.date)}
                    className={`p-3 rounded-md border-2 transition-all ${
                      selectedDate === avail.date
                        ? theme === 'dark'
                          ? 'border-green-500 bg-green-900 text-white'
                          : 'border-green-500 bg-green-50 text-green-700'
                        : theme === 'dark'
                          ? 'border-slate-600 hover:border-green-500 text-gray-300'
                          : 'border-gray-300 hover:border-green-500 text-gray-700'
                    }`}
                  >
                    {formatDate(avail.date)}
                  </button>
                ))}
              </div>
              
              {selectedDate && (
                <div>
                  <h3 className={`text-lg font-medium mb-4 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    <Clock size={18} className="mr-2" /> Available Time Slots
                  </h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {doctor.availability
                      .find(avail => avail.date === selectedDate)
                      ?.slots.map((slot) => (
                        <Link
                          key={slot}
                          to="/consultation"
                          className={`p-3 rounded-md text-center ${
                            theme === 'dark'
                              ? 'bg-green-600 hover:bg-green-700'
                              : 'bg-green-500 hover:bg-green-600'
                          } text-white transition duration-200`}
                        >
                          {slot}
                        </Link>
                      ))}
                  </div>
                </div>
              )}
              
              <div className="flex justify-center mt-8">
                <Link 
                  to="/consultation" 
                  className="flex items-center text-green-600 hover:text-green-700 font-medium group"
                >
                  View all available times
                  <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfilePage;