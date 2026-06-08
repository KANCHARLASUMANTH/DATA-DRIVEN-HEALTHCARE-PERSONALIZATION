import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ArticlesPage from './pages/ArticlesPage';
import ContactPage from './pages/ContactPage';
import AuthPage from './pages/AuthPage';
import AdminPanel from './pages/AdminPanel';
import VideoConsultationPage from './pages/VideoConsultationPage';
import MedicationDeliveryPage from './pages/MedicationDeliveryPage';
import SymptomsAnalyzer from './pages/SymptomsAnalyzer';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ArticleDetailPage from './pages/ArticleDetailPage';
import DoctorProfilePage from './pages/DoctorProfilePage';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="articles" element={<ArticlesPage />} />
              <Route path="articles/:id" element={<ArticleDetailPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="auth" element={<AuthPage />} />
              <Route path="admin/*" element={<AdminPanel />} />
              <Route path="consultation" element={<VideoConsultationPage />} />
              <Route path="doctors/:id" element={<DoctorProfilePage />} />
              <Route path="medication" element={<MedicationDeliveryPage />} />
              <Route path="symptoms" element={<SymptomsAnalyzer />} />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;