
import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";


import Signup from './singup'
import Login from './login'
import Home from './home';

function App() {
  return (
    <>
     <Toaster position="top-center" />


    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
    </>)

}

export default App
