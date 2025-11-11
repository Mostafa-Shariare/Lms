import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import Resource from './pages/Resource'
import Login from './pages/Login'
import Signup from './pages/Signup'



function App() {
 
  return (
    <div>

      <NavBar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/resource" element={<Resource />} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        

      </Routes>
      
    </div>
   
  )
}

export default App
