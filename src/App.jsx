import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Head } from '../src/Components/Head';
import { Index } from '../src/Components/Index';
import { Gallery } from '../src/Components/Gallery'; 
import { About } from '../src/Components/About';
import { Footer } from '../src/Components/Footer';
import "./assets/Style.css"; 

const App = () => {
  return (
    <Router>
      <Head />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/Gallery" element={<Gallery />} />
        <Route path="/About" element={<About />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
