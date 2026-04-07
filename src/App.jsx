import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./Layout/MainLayout";

import Home from './pages/Home';
import Contact from './pages/Contact';
import Media from './pages/Media';
import Blog from './pages/Blog';
import About from './pages/AboutUs';

import DynamicInjuryPage from './pages/DynamicInjuryPage';
function App(){
  return (
    <BrowserRouter>
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/media" element={<Media/>}/>
        <Route path="/blogs" element={<Blog/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/:category/:slug" element={<DynamicInjuryPage />} />
      </Routes>

      
    </MainLayout>
    </BrowserRouter>

    
   
  )
}

export default App