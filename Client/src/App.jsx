import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Login from './pages/Login'
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import Users from './components/Users'
import About from './components/About'
import Settings from './components/Settings'
import { Routes, Route } from 'react-router-dom'
import Crash from './pages/Crash'
import Register from './pages/Register'
import GeminiChat from './components/GeminiChat'

const App = () => {
  return (
    <div className="bg-slate-50">
      <Navbar />

      <div className="flex bg-slate-50 border border-slate-200 rounded-xl">
        <Sidebar />
        <Routes>
          <Route path="/" element={<DashBoard />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/user" element={<Users />} />
          <Route path="/setting" element={<Settings />} />
          <Route path="/crash" element={<Crash />} />
          <Route path="/ask" element={<GeminiChat />} />
        </Routes>
      </div>
      {/* <Counter/> 
        <Login/>  */}
      <Footer />

      <UserInput />
    </div>
  )
}

export default App 
