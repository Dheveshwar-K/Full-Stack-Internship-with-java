import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className="bg-slate-900 text-2xl p-4 text-white"> 
    <center>
        <h1 className="text-vxl font-bold h-10">FixFlow – Hospital Management</h1></center>
      <div>
        <Link to="/register">Register</Link> 
        <Link to="/login">Login</Link> 
      </div>
    </div>
  )
}

export default Navbar 


