
import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="mb-2 border-b border-indigo-700 pb-3 text-2xl font-extrabold tracking-wide text-indigo-300">

      <h2 className="rounded-xl bg-white/10 px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-indigo-500">
        Menu
      </h2>

      <Link to="/" className="rounded-xl bg-white/10 px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-indigo-500">
        Hospital Dashboard
      </Link>

      <Link to="/login" className="rounded-xl bg-white/10 px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-indigo-500">
        Login
      </Link>

      <Link to="/about" className="rounded-xl bg-white/10 px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-indigo-500">
        About
      </Link>

      <Link to="/user" className="p-2 m-3 bg-blue-100 rounded-full hover:bg-green-500 transition duration-300">
        Patient Records
      </Link>

      <Link to="/setting" className="rounded-xl bg-white/10 px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-indigo-500">
        Settings
      </Link>

      <Link to="/crash" className="rounded-xl bg-white/10 px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-indigo-500">
        Crash Test
      </Link>

      <Link to="/register" className="rounded-xl bg-white/10 px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-indigo-500">
        Register
      </Link>

      <Link to="/ask" className="rounded-xl bg-white/10 px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-indigo-500">
        Hospital AI
      </Link>

    </div>
  );
};

export default Sidebar;
