import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Calendar, Clock, User, Video, Phone, Mic, MicOff, PhoneOff, AlertCircle, Check, X } from 'lucide-react';

// Mock doctor data
const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    rating: 4.9,
    image: 'https://images.pexels.com/photos/5214995/pexels-photo-5214995.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    availability: [
      { date: '2025-06-22', slots: ['10:00 AM', '1:30 PM', '4:00 PM'] },
      { date: '2025-06-23', slots: ['9:30 AM', '11:00 AM', '3:30 PM'] },
      { date: '2025-06-24', slots: ['10:30 AM', '2:00 PM', '5:00 PM'] }
    ]
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Neurology',
    rating: 4.8,
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    availability: [
      { date: '2025-06-22', slots: ['9:00 AM', '11:30 AM', '3:00 PM'] },
      { date: '2025-06-23', slots: ['10:30 AM', '1:00 PM', '4:30 PM'] },
      { date: '2025-06-24', slots: ['9:30 AM', '12:00 PM', '2:30 PM'] }
    ]
  },
  {
    id: 3,
    name: 'Dr. Emily Wilson',
    specialty: 'Pediatrics',
    rating: 4.7,
    image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    availability: [
      { date: '2025-06-22', slots: ['10:00 AM', '12:30 PM', '3:00 PM'] },
      { date: '2025-06-23', slots: ['9:00 AM', '11:30 AM', '2:00 PM'] },
      { date: '2025-06-24', slots: ['10:30 AM', '1:00 PM', '4:00 PM'] }
    ]
  },
  {
    id: 4,
    name: 'Dr. James Anderson',
    specialty: 'Dermatology',
    rating: 4.6,
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    availability: [
      { date: '2025-06-22', slots: ['9:30 AM', '11:00 AM', '2:30 PM'] },
      { date: '2025-06-23', slots: ['10:00 AM', '1:30 PM', '4:00 PM'] },
      { date: '2025-06-24', slots: ['9:00 AM', '12:30 PM', '3:30 PM'] }
    ]
  }
];

// Types
type BookingStep = 'select-doctor' | 'select-date-time' | 'confirmation' | 'video-call';

type Booking = {
  doctorId: number | null;
  date: string | null;
  time: string | null;
};

const VideoConsultationPage = () => {
  const { isAuthenticated, user } = useAuth();
  const { theme } = useTheme();
  const [currentStep, setCurrentStep] = useState<BookingStep>('select-doctor');
  const [booking, setBooking] = useState<Booking>({
    doctorId: null,
    date: null,
    time: null
  });
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [isMicActive, setIsMicActive] = useState(true);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  
  const filteredDoctors = selectedSpecialty 
    ? doctors.filter(doctor => doctor.specialty === selectedSpecialty)
    : doctors;
  
  const selectedDoctor = booking.doctorId ? doctors.find(d => d.id === booking.doctorId) : null;
  
  const handleSelectDoctor = (doctorId: number) => {
    setBooking({ ...booking, doctorId });
    setCurrentStep('select-date-time');
  };
  
  const handleSelectDateTime = (date: string, time: string) => {
    setBooking({ ...booking, date, time });
    setCurrentStep('confirmation');
  };
  
  const handleConfirmBooking = () => {
    // In a real app, this would send the booking to the server
    // For demo purposes, we just move to the video call screen
    setCurrentStep('video-call');
  };
  
  const handleCancelBooking = () => {
    setBooking({
      doctorId: null,
      date: null,
      time: null
    });
    setCurrentStep('select-doctor');
  };
  
  const handleEndCall = () => {
    setCurrentStep('select-doctor');
    setBooking({
      doctorId: null,
      date: null,
      time: null
    });
    setIsVideoActive(false);
  };
  
  // Booking steps components
  const SelectDoctorStep = () => (
    <div>
      <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Choose a Doctor</h2>
      
      <div className="mb-6">
        <label htmlFor="specialty" className={`block mb-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
          Filter by Specialty
        </label>
        <select
          id="specialty"
          value={selectedSpecialty}
          onChange={(e) => setSelectedSpecialty(e.target.value)}
          className={`w-full md:w-64 p-2 rounded-md ${
            theme === 'dark'
              ? 'bg-slate-800 text-white border-slate-600'
              : 'bg-white text-gray-900 border-gray-300'
          } border focus:outline-none focus:ring-2 focus:ring-green-500`}
        >
          <option value="">All Specialties</option>
          <option value="Cardiology">Cardiology</option>
          <option value="Neurology">Neurology</option>
          <option value="Pediatrics">Pediatrics</option>
          <option value="Dermatology">Dermatology</option>
        </select>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <div 
            key={doctor.id} 
            className={`rounded-xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-md ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'}`}
          >
            <div className="relative h-48">
              <img 
                src={doctor.image} 
                alt={doctor.name} 
                className="w-full h-full object-cover"
              />
              <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${
                theme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'
              }`}>
                ★ {doctor.rating}
              </div>
            </div>
            <div className="p-5">
              <h3 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{doctor.name}</h3>
              <p className={`mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Specialty: {doctor.specialty}
              </p>
              <button
                onClick={() => handleSelectDoctor(doctor.id)}
                className={`w-full py-2 rounded-md ${
                  theme === 'dark'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-green-500 hover:bg-green-600'
                } text-white transition duration-200`}
              >
                Book Consultation
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  
  const SelectDateTimeStep = () => {
    if (!selectedDoctor) return null;
    
    return (
      <div>
        <button
          onClick={() => setCurrentStep('select-doctor')}
          className={`mb-6 flex items-center ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
            <path d="M19 12H5"></path>
            <path d="M12 19l-7-7 7-7"></path>
          </svg>
          Back to Doctors
        </button>
        
        <div className="flex flex-col md:flex-row gap-8">
          <div className={`rounded-xl overflow-hidden shadow-sm ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} md:w-1/3`}>
            <div className="relative h-48">
              <img 
                src={selectedDoctor.image} 
                alt={selectedDoctor.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedDoctor.name}</h3>
              <p className={`mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Specialty: {selectedDoctor.specialty}
              </p>
              <div className="flex items-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400 mr-1">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {selectedDoctor.rating}
                </span>
              </div>
            </div>
          </div>
          
          <div className="md:w-2/3">
            <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Select Date & Time</h2>
            
            <div className={`rounded-xl shadow-sm ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} p-6`}>
              <h3 className={`text-lg font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                <Calendar size={20} className="mr-2" /> Available Dates
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {selectedDoctor.availability.map((avail) => (
                  <button
                    key={avail.date}
                    onClick={() => setBooking({ ...booking, date: avail.date })}
                    className={`p-3 rounded-md border-2 transition-all ${
                      booking.date === avail.date
                        ? theme === 'dark'
                          ? 'border-green-500 bg-green-900 text-white'
                          : 'border-green-500 bg-green-50 text-green-700'
                        : theme === 'dark'
                          ? 'border-slate-600 hover:border-green-500 text-gray-300'
                          : 'border-gray-300 hover:border-green-500 text-gray-700'
                    }`}
                  >
                    {new Date(avail.date).toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </button>
                ))}
              </div>
              
              {booking.date && (
                <>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    <Clock size={20} className="mr-2" /> Available Time Slots
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {selectedDoctor.availability
                      .find(avail => avail.date === booking.date)
                      ?.slots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => handleSelectDateTime(booking.date!, slot)}
                          className={`p-3 rounded-md transition-all ${
                            theme === 'dark'
                              ? 'bg-green-600 hover:bg-green-700'
                              : 'bg-green-500 hover:bg-green-600'
                          } text-white`}
                        >
                          {slot}
                        </button>
                      ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  const ConfirmationStep = () => {
    if (!selectedDoctor || !booking.date || !booking.time) return null;
    
    return (
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => setCurrentStep('select-date-time')}
          className={`mb-6 flex items-center ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'} transition duration-200`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
            <path d="M19 12H5"></path>
            <path d="M12 19l-7-7 7-7"></path>
          </svg>
          Back to Date & Time
        </button>
        
        <div className={`rounded-xl shadow-md ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} p-6`}>
          <h2 className={`text-2xl font-bold mb-6 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Confirm Your Consultation</h2>
          
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
              <img 
                src={selectedDoctor.image} 
                alt={selectedDoctor.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedDoctor.name}</h3>
              <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>{selectedDoctor.specialty}</p>
            </div>
          </div>
          
          <div className={`rounded-md p-4 mb-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
            <div className={`flex items-center mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              <Calendar size={18} className="mr-2" />
              <span className="font-medium">Date:</span>
              <span className="ml-2">
                {new Date(booking.date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            </div>
            <div className={`flex items-center ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              <Clock size={18} className="mr-2" />
              <span className="font-medium">Time:</span>
              <span className="ml-2">{booking.time}</span>
            </div>
          </div>
          
          <div className={`rounded-md p-4 mb-6 ${theme === 'dark' ? 'bg-blue-900' : 'bg-blue-50'}`}>
            <div className="flex items-start">
              <div className="mr-3 mt-1">
                <Video size={20} className={theme === 'dark' ? 'text-blue-300' : 'text-blue-600'} />
              </div>
              <div>
                <h4 className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-blue-800'}`}>
                  How Video Consultation Works
                </h4>
                <ul className={`text-sm space-y-1 ${theme === 'dark' ? 'text-blue-200' : 'text-blue-700'}`}>
                  <li>• Join the call 5 minutes before your scheduled time</li>
                  <li>• Make sure your camera and microphone are working</li>
                  <li>• Choose a quiet place with good internet connection</li>
                  <li>• Have any relevant medical records or notes handy</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleCancelBooking}
              className={`flex-1 py-3 rounded-md ${
                theme === 'dark'
                  ? 'bg-slate-600 hover:bg-slate-700'
                  : 'bg-gray-200 hover:bg-gray-300'
              } text-center transition duration-200`}
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmBooking}
              className={`flex-1 py-3 rounded-md ${
                theme === 'dark'
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-green-500 hover:bg-green-600'
              } text-white text-center transition duration-200`}
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  const VideoCallStep = () => {
    if (!selectedDoctor) return null;
    
    return (
      <div className="h-[calc(100vh-200px)] flex flex-col">
        <div className={`rounded-xl ${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-900'} flex-grow overflow-hidden relative`}>
          {/* Main video feed (doctor) */}
          <div className="w-full h-full bg-black flex items-center justify-center">
            <div className="text-center">
              <Video size={48} className="mx-auto mb-4 text-gray-500" />
              <p className="text-gray-400 text-lg">Connecting to {selectedDoctor.name}...</p>
            </div>
          </div>
          
          {/* Self video feed */}
          <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-700 rounded-lg overflow-hidden border-2 border-gray-600">
            {isVideoActive ? (
              <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                <User size={32} className="text-gray-500" />
              </div>
            ) : (
              <div className="w-full h-full bg-gray-800 flex flex-col items-center justify-center">
                <Video size={24} className="text-gray-500 mb-2" />
                <p className="text-gray-500 text-xs">Camera is off</p>
              </div>
            )}
          </div>
          
          {/* Call controls */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-gray-800 bg-opacity-80 px-6 py-3 rounded-full">
            <button
              onClick={() => setIsVideoActive(!isVideoActive)}
              className={`p-3 rounded-full ${
                isVideoActive ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
              } transition duration-200`}
              aria-label={isVideoActive ? "Turn off camera" : "Turn on camera"}
            >
              <Video size={20} className="text-white" />
            </button>
            
            <button
              onClick={() => setIsMicActive(!isMicActive)}
              className={`p-3 rounded-full ${
                isMicActive ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
              } transition duration-200`}
              aria-label={isMicActive ? "Mute microphone" : "Unmute microphone"}
            >
              {isMicActive ? (
                <Mic size={20} className="text-white" />
              ) : (
                <MicOff size={20} className="text-white" />
              )}
            </button>
            
            <button
              onClick={handleEndCall}
              className="p-3 rounded-full bg-red-600 hover:bg-red-700 transition duration-200"
              aria-label="End call"
            >
              <PhoneOff size={20} className="text-white" />
            </button>
          </div>
        </div>
        
        <div className={`mt-4 p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                <img src={selectedDoctor.image} alt={selectedDoctor.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedDoctor.name}</h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{selectedDoctor.specialty}</p>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm ${theme === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'}`}>
              Call in progress
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'select-doctor':
        return <SelectDoctorStep />;
      case 'select-date-time':
        return <SelectDateTimeStep />;
      case 'confirmation':
        return <ConfirmationStep />;
      case 'video-call':
        return <VideoCallStep />;
      default:
        return <SelectDoctorStep />;
    }
  };
  
  // Main component render
  return (
    <div>
      {!isAuthenticated ? (
        <div className={`rounded-xl p-8 text-center ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-md`}>
          <AlertCircle size={48} className={`mx-auto mb-4 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-500'}`} />
          <h2 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Please Sign In to Book a Consultation
          </h2>
          <p className={`mb-6 max-w-md mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            You need to be signed in to book and attend video consultations with our healthcare professionals.
          </p>
          <a 
            href="/auth" 
            className={`inline-block px-6 py-3 rounded-md ${
              theme === 'dark'
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-green-500 hover:bg-green-600'
            } text-white transition duration-200`}
          >
            Sign In
          </a>
        </div>
      ) : currentStep !== 'video-call' ? (
        <>
          {/* Consultation Header */}
          <div className={`rounded-xl p-8 mb-10 ${theme === 'dark' ? 'bg-slate-700' : 'bg-gradient-to-r from-green-50 to-blue-50'}`}>
            <h1 className={`text-3xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Video Consultations
            </h1>
            <p className={`max-w-2xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Connect with our healthcare professionals through secure video consultations from the comfort of your home. Choose a doctor, select a convenient time, and get the medical advice you need.
            </p>
            
            <div className="mt-6 flex flex-wrap gap-4">
              <div className={`flex items-center p-3 rounded-md ${theme === 'dark' ? 'bg-slate-600' : 'bg-white'}`}>
                <div className={`w-10 h-10 rounded-full ${theme === 'dark' ? 'bg-slate-500' : 'bg-green-100'} flex items-center justify-center mr-3`}>
                  <Check size={20} className="text-green-600" />
                </div>
                <div>
                  <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Qualified Professionals</h3>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>All our doctors are verified specialists</p>
                </div>
              </div>
              
              <div className={`flex items-center p-3 rounded-md ${theme === 'dark' ? 'bg-slate-600' : 'bg-white'}`}>
                <div className={`w-10 h-10 rounded-full ${theme === 'dark' ? 'bg-slate-500' : 'bg-green-100'} flex items-center justify-center mr-3`}>
                  <Check size={20} className="text-green-600" />
                </div>
                <div>
                  <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Secure & Private</h3>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Encrypted video calls protect your privacy</p>
                </div>
              </div>
              
              <div className={`flex items-center p-3 rounded-md ${theme === 'dark' ? 'bg-slate-600' : 'bg-white'}`}>
                <div className={`w-10 h-10 rounded-full ${theme === 'dark' ? 'bg-slate-500' : 'bg-green-100'} flex items-center justify-center mr-3`}>
                  <Check size={20} className="text-green-600" />
                </div>
                <div>
                  <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Convenient Scheduling</h3>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Choose times that work for you</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Progress Indicator */}
          <div className="mb-10">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep === 'select-doctor' || currentStep === 'select-date-time' || currentStep === 'confirmation'
                    ? theme === 'dark' ? 'bg-green-600 text-white' : 'bg-green-500 text-white'
                    : theme === 'dark' ? 'bg-slate-600 text-gray-300' : 'bg-gray-200 text-gray-500'
                } transition-colors duration-300`}>
                  <User size={20} />
                </div>
                <span className={`mt-2 text-sm ${
                  currentStep === 'select-doctor'
                    ? theme === 'dark' ? 'text-white font-medium' : 'text-gray-900 font-medium'
                    : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>Choose Doctor</span>
              </div>
              
              <div className={`flex-grow mx-2 h-1 ${
                currentStep === 'select-date-time' || currentStep === 'confirmation'
                  ? theme === 'dark' ? 'bg-green-600' : 'bg-green-500'
                  : theme === 'dark' ? 'bg-slate-600' : 'bg-gray-200'
              } transition-colors duration-300`}></div>
              
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep === 'select-date-time' || currentStep === 'confirmation'
                    ? theme === 'dark' ? 'bg-green-600 text-white' : 'bg-green-500 text-white'
                    : theme === 'dark' ? 'bg-slate-600 text-gray-300' : 'bg-gray-200 text-gray-500'
                } transition-colors duration-300`}>
                  <Calendar size={20} />
                </div>
                <span className={`mt-2 text-sm ${
                  currentStep === 'select-date-time'
                    ? theme === 'dark' ? 'text-white font-medium' : 'text-gray-900 font-medium'
                    : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>Select Time</span>
              </div>
              
              <div className={`flex-grow mx-2 h-1 ${
                currentStep === 'confirmation'
                  ? theme === 'dark' ? 'bg-green-600' : 'bg-green-500'
                  : theme === 'dark' ? 'bg-slate-600' : 'bg-gray-200'
              } transition-colors duration-300`}></div>
              
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep === 'confirmation'
                    ? theme === 'dark' ? 'bg-green-600 text-white' : 'bg-green-500 text-white'
                    : theme === 'dark' ? 'bg-slate-600 text-gray-300' : 'bg-gray-200 text-gray-500'
                } transition-colors duration-300`}>
                  <Check size={20} />
                </div>
                <span className={`mt-2 text-sm ${
                  currentStep === 'confirmation'
                    ? theme === 'dark' ? 'text-white font-medium' : 'text-gray-900 font-medium'
                    : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>Confirm</span>
              </div>
            </div>
          </div>
          
          {/* Current Step Content */}
          {renderCurrentStep()}
        </>
      ) : (
        // Video Call View (full screen)
        renderCurrentStep()
      )}
    </div>
  );
};

export default VideoConsultationPage;