import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Admissions = lazy(() => import('./pages/Admissions'));
const FacultyDirectory = lazy(() => import('./pages/FacultyDirectory'));
const Achievers = lazy(() => import('./pages/Achievers'));
const FeeStructure = lazy(() => import('./pages/FeeStructure'));
const ResourceHub = lazy(() => import('./pages/ResourceHub'));
const Contact = lazy(() => import('./pages/Contact'));

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-navy-200 border-t-gold-500 rounded-full animate-spin"></div>
    </div>
  );
}

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/faculty" element={<FacultyDirectory />} />
            <Route path="/achievers" element={<Achievers />} />
            <Route path="/fee-structure" element={<FeeStructure />} />
            <Route path="/resources" element={<ResourceHub />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
