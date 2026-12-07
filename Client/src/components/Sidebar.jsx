
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="flex flex-col gap-3 m-2 p-3 bg-slate-800 border-b border-slate-700 text-lg font-extrabold tracking-wide text-slate-200 rounded-xl overflow-hidden">

      <h2 className="rounded-xl bg-indigo-700 text-white px-4 py-2.5 font-medium">
        Menu
      </h2>

      <NavLink
        to="/"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-teal-600 hover:text-white ${isActive ? 'bg-teal-600 text-white' : 'bg-slate-700/60 text-slate-200'
          }`
        }
      >
        Hospital Dashboard
      </NavLink>

      <NavLink
        to="/login"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-teal-600 hover:text-white ${isActive ? 'bg-teal-600 text-white' : 'bg-slate-700/60 text-slate-200'
          }`
        }
      >
        Login
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-teal-600 hover:text-white ${isActive ? 'bg-teal-600 text-white' : 'bg-slate-700/60 text-slate-200'
          }`
        }
      >
        About
      </NavLink>

      <NavLink
        to="/user"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-teal-600 hover:text-white ${isActive ? 'bg-teal-600 text-white' : 'bg-slate-700/60 text-slate-200'
          }`
        }
      >
        Patient Records
      </NavLink>

      <NavLink
        to="/setting"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-teal-600 hover:text-white ${isActive ? 'bg-teal-600 text-white' : 'bg-slate-700/60 text-slate-200'
          }`
        }
      >
        Settings
      </NavLink>

      <NavLink
        to="/crash"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-teal-600 hover:text-white ${isActive ? 'bg-teal-600 text-white' : 'bg-slate-700/60 text-slate-200'
          }`
        }
      >
        Crash Test
      </NavLink>

      <NavLink
        to="/register"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-teal-600 hover:text-white ${isActive ? 'bg-teal-600 text-white' : 'bg-slate-700/60 text-slate-200'
          }`
        }
      >
        Register
      </NavLink>

      <NavLink
        to="/ask"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2.5 font-medium transition duration-200 hover:translate-x-1 hover:bg-teal-600 hover:text-white ${isActive ? 'bg-teal-600 text-white' : 'bg-slate-700/60 text-slate-200'
          }`
        }
      >
        Hospital AI
      </NavLink>

    </div>
  );
};

export default Sidebar;
