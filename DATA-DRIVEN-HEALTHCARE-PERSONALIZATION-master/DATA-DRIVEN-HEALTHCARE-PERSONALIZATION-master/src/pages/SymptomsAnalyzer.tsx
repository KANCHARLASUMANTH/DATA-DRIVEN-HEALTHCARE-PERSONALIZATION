import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Search, AlertCircle, Stethoscope, Pill, Heart, Brain, Thermometer } from 'lucide-react';

// Mock symptoms database
const symptoms = [
  { id: 1, name: 'Headache', category: 'Neurological' },
  { id: 2, name: 'Fever', category: 'General' },
  { id: 3, name: 'Cough', category: 'Respiratory' },
  { id: 4, name: 'Fatigue', category: 'General' },
  { id: 5, name: 'Nausea', category: 'Digestive' },
  { id: 6, name: 'Joint Pain', category: 'Musculoskeletal' },
  { id: 7, name: 'Dizziness', category: 'Neurological' },
  { id: 8, name: 'Chest Pain', category: 'Cardiovascular' },
  { id: 9, name: 'Shortness of Breath', category: 'Respiratory' },
  { id: 10, name: 'Stomach Pain', category: 'Digestive' }
];

// Mock conditions database with associated symptoms and recommendations
const conditions = [
  {
    name: 'Common Cold',
    symptoms: ['Cough', 'Fever', 'Fatigue'],
    medications: [
      { name: 'Acetaminophen', dosage: '500mg every 6 hours' },
      { name: 'Decongestant', dosage: 'As directed on package' }
    ],
    tips: [
      'Rest and stay hydrated',
      'Use a humidifier',
      'Gargle with salt water',
      'Take vitamin C supplements'
    ]
  },
  {
    name: 'Migraine',
    symptoms: ['Headache', 'Nausea', 'Dizziness'],
    medications: [
      { name: 'Ibuprofen', dosage: '400mg as needed' },
      { name: 'Sumatriptan', dosage: 'As prescribed by doctor' }
    ],
    tips: [
      'Rest in a dark, quiet room',
      'Apply cold or warm compress',
      'Stay hydrated',
      'Avoid triggers like bright lights and loud noises'
    ]
  },
  {
    name: 'Gastritis',
    symptoms: ['Stomach Pain', 'Nausea'],
    medications: [
      { name: 'Antacids', dosage: 'As directed on package' },
      { name: 'Omeprazole', dosage: '20mg once daily' }
    ],
    tips: [
      'Eat smaller, frequent meals',
      'Avoid spicy and acidic foods',
      'Stay upright after eating',
      'Avoid alcohol and caffeine'
    ]
  }
];

const SymptomsAnalyzer = () => {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [analysis, setAnalysis] = useState<typeof conditions[0] | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const filteredSymptoms = symptoms.filter(symptom =>
    symptom.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleSymptomToggle = (symptomName: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptomName)
        ? prev.filter(s => s !== symptomName)
        : [...prev, symptomName]
    );
  };
  
  const analyzeSymptoms = () => {
    setIsAnalyzing(true);
    
    // Simulate analysis with a delay
    setTimeout(() => {
      // Find condition with most matching symptoms
      const matchedCondition = conditions.reduce((best, current) => {
        const matchingSymptoms = current.symptoms.filter(s => selectedSymptoms.includes(s));
        const bestMatching = best?.symptoms.filter(s => selectedSymptoms.includes(s)) || [];
        
        return matchingSymptoms.length > bestMatching.length ? current : best;
      }, null as typeof conditions[0] | null);
      
      setAnalysis(matchedCondition);
      setIsAnalyzing(false);
    }, 1500);
  };
  
  return (
    <div className="max-w-4xl mx-auto">
      {/* Header Section */}
      <div className={`rounded-xl p-8 mb-10 ${theme === 'dark' ? 'bg-slate-700' : 'bg-gradient-to-r from-green-50 to-blue-50'}`}>
        <h1 className={`text-3xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Symptoms Analyzer
        </h1>
        <p className={`max-w-2xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
          Select your symptoms to receive personalized health recommendations and potential treatment options. Remember, this tool is for informational purposes only and should not replace professional medical advice.
        </p>
      </div>
      
      {/* Warning Message */}
      <div className={`mb-8 p-4 rounded-xl ${theme === 'dark' ? 'bg-red-900' : 'bg-red-50'} flex items-start`}>
        <AlertCircle className={`flex-shrink-0 mr-3 ${theme === 'dark' ? 'text-red-400' : 'text-red-500'}`} />
        <div>
          <h3 className={`font-semibold ${theme === 'dark' ? 'text-red-400' : 'text-red-800'}`}>
            Important Notice
          </h3>
          <p className={`mt-1 text-sm ${theme === 'dark' ? 'text-red-300' : 'text-red-700'}`}>
            This tool provides general guidance only. For serious symptoms or medical emergencies, please seek immediate medical attention or consult with a healthcare professional.
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Symptoms Selection */}
        <div>
          <div className={`rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm p-6`}>
            <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Stethoscope className="mr-2" /> Select Your Symptoms
            </h2>
            
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Search size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
              </div>
              <input
                type="text"
                placeholder="Search symptoms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 rounded-md ${
                  theme === 'dark' 
                    ? 'bg-slate-800 text-white placeholder-gray-400 border-slate-600'
                    : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300'
                } border focus:outline-none focus:ring-2 focus:ring-green-500`}
              />
            </div>
            
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredSymptoms.map((symptom) => (
                <button
                  key={symptom.id}
                  onClick={() => handleSymptomToggle(symptom.name)}
                  className={`w-full p-3 rounded-md flex items-center justify-between transition-colors ${
                    selectedSymptoms.includes(symptom.name)
                      ? theme === 'dark'
                        ? 'bg-green-900 text-white'
                        : 'bg-green-100 text-green-800'
                      : theme === 'dark'
                        ? 'bg-slate-600 hover:bg-slate-500 text-gray-200'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <span>{symptom.name}</span>
                  <span className={`text-sm ${
                    selectedSymptoms.includes(symptom.name)
                      ? theme === 'dark' ? 'text-green-300' : 'text-green-700'
                      : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {symptom.category}
                  </span>
                </button>
              ))}
            </div>
            
            {selectedSymptoms.length > 0 && (
              <div className="mt-6">
                <button
                  onClick={analyzeSymptoms}
                  disabled={isAnalyzing}
                  className={`w-full py-3 rounded-md ${
                    theme === 'dark'
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-green-500 hover:bg-green-600'
                  } text-white transition duration-200 flex items-center justify-center`}
                >
                  {isAnalyzing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing Symptoms...
                    </>
                  ) : (
                    'Analyze Symptoms'
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* Analysis Results */}
        <div>
          {selectedSymptoms.length > 0 ? (
            <div className={`rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm p-6`}>
              <h2 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                <Brain className="mr-2" /> Analysis Results
              </h2>
              
              <div className="mb-6">
                <h3 className={`font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Selected Symptoms:</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((symptom) => (
                    <span
                      key={symptom}
                      className={`px-3 py-1 rounded-full text-sm ${
                        theme === 'dark' ? 'bg-slate-600 text-white' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {symptom}
                    </span>
                  ))}
                </div>
              </div>
              
              {analysis ? (
                <div className="space-y-6">
                  <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-50'}`}>
                    <div className="flex items-center mb-2">
                      <Thermometer className={`mr-2 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-500'}`} />
                      <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        Possible Condition
                      </h3>
                    </div>
                    <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                      {analysis.name}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className={`font-semibold mb-3 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      <Pill className="mr-2" /> Recommended Medications
                    </h3>
                    <div className="space-y-2">
                      {analysis.medications.map((med, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-md ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-50'}`}
                        >
                          <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                            {med.name}
                          </p>
                          <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                            {med.dosage}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className={`font-semibold mb-3 flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      <Heart className="mr-2" /> Health Tips
                    </h3>
                    <ul className={`list-disc pl-5 space-y-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                      {analysis.tips.map((tip, index) => (
                        <li key={index}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className={`text-center py-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {isAnalyzing ? (
                    <div className="flex flex-col items-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mb-4"></div>
                      <p>Analyzing your symptoms...</p>
                    </div>
                  ) : (
                    <p>Click "Analyze Symptoms" to get recommendations</p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className={`rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm p-6 text-center`}>
              <Brain size={48} className={`mx-auto mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
              <h3 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Select Your Symptoms
              </h3>
              <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                Choose one or more symptoms from the list to get started with the analysis
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomsAnalyzer;