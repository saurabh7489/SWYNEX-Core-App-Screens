import { BrowserRouter, Routes, Route } from "react-router-dom";

import React from 'react'
import Navbar from './components/Navbar'
import Content from './components/Content'

import Habits from './pages/Habits'
import Progress from './pages/Progress'


function App() {
  return (
   <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/Habits" element={<Habits />} />
        <Route path="/Progress" element={<Progress />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
