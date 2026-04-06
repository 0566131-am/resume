import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./Home";
import Projects from "./Projects";
import Education from "./Education";
import Internship from "./Internship";
import PartTimeJob from "./PartTimeJob";
import Header from "./Header";
import Footer from "./Footer";

const MyProfile = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/education" element={<Education />} />
        <Route path="/internship" element={<Internship />} />
        <Route path="/part-time-job" element={<PartTimeJob />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default MyProfile;