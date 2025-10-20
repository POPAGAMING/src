import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Results from './components/Results';
import LearniXAI from './components/LearniXAI';
import OurProcess from './components/OurProcess';
import MarksAnalyze from './components/MarksAnalyze';
import PaperCenters from './components/PaperCenters';
import AboutTeacher from './components/AboutTeacher';
import StudentRanks from './components/StudentRanks';
import StudentIdeas from './components/StudentIdeas';
import Gallery from './components/Gallery';
import Telegram from './components/Telegram';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gray-50">
      <Header />
      <Hero />
      <Results />
      <LearniXAI />
      <OurProcess />
      <MarksAnalyze />
      <PaperCenters />
      <AboutTeacher />
      <StudentRanks />
      <StudentIdeas />
      <Gallery />
      <Telegram />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;