import { useState } from 'react';
import './App.css';

import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Schedule from './components/Schedule';
import Instructor from './components/Instructor';
import Syllabus from './components/Syllabus';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <div className="glow-sphere glow-1"></div>
      <div className="glow-sphere glow-2"></div>

      <Header onBookNow={openModal} />
      <Hero onBookNow={openModal} />
      <Stats />
      <About />
      <Schedule onBookNow={openModal} />
      <Instructor />
      <Syllabus />
      <Pricing onBookNow={openModal} />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
      <BookingModal isOpen={modalOpen} onClose={closeModal} />
    </>
  );
}

export default App;
