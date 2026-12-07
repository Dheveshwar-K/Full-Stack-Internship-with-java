import React, { useState, useEffect } from 'react';
import UserDeatils from '@/components/UserDeatils';
import UserForm from '@/components/UserForm';
import { Button } from '../components/ui/button';
import {
  Users,
  Calendar,
  Activity,
  Stethoscope,
  Plus,
  Search,
  Bell,
  X,
  TrendingUp,
  Clock,
  HeartPulse,
  Sparkles,
  ShieldCheck,
  Pill
} from 'lucide-react';

const DashBoard = () => {
  // Friendly 3D/Cartoonish Avatars for Patients
  const [users, setUsers] = useState([
    {
      name: "Aarav Sharma",
      age: 34,
      department: "Cardiology",
      status: "Stable",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Aarav&backgroundColor=b6e3f4",
      lastVisit: "Today, 10:30 AM"
    },
    {
      name: "Priya Nair",
      age: 28,
      department: "Neurology",
      status: "In Consultation",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Priya&backgroundColor=ffdfbf",
      lastVisit: "Today, 11:15 AM"
    },
    {
      name: "Kabir Verma",
      age: 12,
      department: "Pediatrics",
      status: "Recovered",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Kabir&backgroundColor=c0aede",
      lastVisit: "Yesterday, 4:20 PM"
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const addUser = (user) => {
    const seedName = user.name || user.Name || `Patient${users.length + 1}`;
    const newPatient = {
      ...user,
      avatar:
        user.avatar ||
        `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(
          seedName
        )}&backgroundColor=d1d4f9`,
      status: user.status || "Admitted",
      lastVisit: "Just now"
    };
    setUsers([newPatient, ...users]);
    setIsModalOpen(false);
  };

  useEffect(() => {
    document.title = `FixFlow | Total Patients: ${users.length}`;
  }, [users]);

  const filteredUsers = users.filter((u) =>
    (u.name || u.Name || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f4f7fe] text-slate-800 p-5 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-7">
        
        {/* TOP ACTION BAR (No duplicate sidebar!) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 px-6 rounded-2xl shadow-sm border border-slate-100">
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Hospital Dashboard
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-700">
                Live
              </span>
            </h1>
            <p className="text-xs text-slate-500">
              Welcome back, Chief Medical Officer • FixFlow Care System
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search patient name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-100/80 border border-transparent focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 rounded-xl text-sm outline-none transition"
              />
            </div>

            {/* Notification Bell */}
            <button className="p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200/70 relative transition">
              <Bell className="w-5 h-5" />
              <span className="w-2 h-2 bg-rose-500 rounded-full absolute top-2 right-2.5"></span>
            </button>

            {/* Primary CTA */}
            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-700 hover:to-emerald-600 text-white rounded-xl px-5 py-2.5 shadow-md shadow-teal-500/25 flex items-center gap-2 font-semibold transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Register Patient
            </Button>
          </div>
        </div>

        {/* VIBRANT ILLUSTRATED CARTOONIC HERO BANNER */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-600 via-teal-600 to-emerald-500 text-white shadow-lg">
          {/* Decorative Soft Cartoon Bubbles */}
          <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-white/10 blur-xl pointer-events-none"></div>
          <div className="absolute -bottom-16 left-1/3 w-64 h-64 rounded-full bg-teal-300/15 blur-xl pointer-events-none"></div>

          <div className="relative z-10 p-6 md:p-9 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl space-y-3 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Smart Healthcare & Patient Care Hub
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-snug">
                Caring for Every Patient with Precision & Speed
              </h2>
              <p className="text-teal-50 text-sm md:text-base opacity-90">
                Track real-time admissions, monitor ward capacity, and coordinate instantly with your on-duty specialists.
              </p>
              <div className="pt-1 flex flex-wrap justify-center md:justify-start gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs bg-black/20 px-3 py-1.5 rounded-xl">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" /> 24/7 Emergency Ready
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs bg-black/20 px-3 py-1.5 rounded-xl">
                  <HeartPulse className="w-4 h-4 text-rose-300" /> 98.4% Recovery Rate
                </span>
              </div>
            </div>

            {/* CARTOON DOCTOR ILLUSTRATION CARD */}
            <div className="flex items-center gap-4 bg-white/15 backdrop-blur-md p-4 pr-6 rounded-3xl border border-white/25 shadow-xl shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-amber-100 p-1 shadow-inner overflow-hidden flex items-center justify-center">
                <img
                  src="https://api.dicebear.com/9.x/micah/svg?seed=DrAnanya&backgroundColor=ffdfbf"
                  alt="Cartoon Doctor"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-amber-200">
                  ★ Chief On-Duty
                </span>
                <h3 className="text-lg font-bold text-white">Dr. Ananya Rao</h3>
                <p className="text-xs text-teal-100">Cardiology & ICU Lead</p>
                <span className="mt-1.5 inline-block text-[11px] bg-emerald-400/25 text-emerald-100 px-2.5 py-0.5 rounded-full font-medium">
                  ● Available Now
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 STANDARD KPI STAT CARDS WITH COLORFUL ICON BADGES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Dynamic Total Patients */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Total Patients
              </p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <h3 className="text-2xl font-extrabold text-slate-900">{users.length}</h3>
                <span className="text-xs font-bold text-emerald-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5" /> +12%
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Specialists */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Stethoscope className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Specialists
              </p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <h3 className="text-2xl font-extrabold text-slate-900">24</h3>
                <span className="text-xs font-semibold text-indigo-600">On Shift</span>
              </div>
            </div>
          </div>

          {/* Card 3: Scheduled Visits */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Calendar className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Appointments
              </p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <h3 className="text-2xl font-extrabold text-slate-900">48</h3>
                <span className="text-xs font-semibold text-amber-600">Today</span>
              </div>
            </div>
          </div>

          {/* Card 4: Ward Capacity */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <Activity className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Ward Beds
              </p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <h3 className="text-2xl font-extrabold text-slate-900">112/140</h3>
                <span className="text-xs font-semibold text-rose-600">78%</span>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN 2-COLUMN WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          
          {/* LEFT 2 COLUMNS: ADMITTED PATIENTS LIST */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Admitted & Registered Patients
                </h2>
                <p className="text-xs text-slate-500">
                  Click "+ Register Patient" at the top to admit new patients
                </p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold">
                {filteredUsers.length} {filteredUsers.length === 1 ? 'Patient' : 'Patients'}
              </span>
            </div>

            {filteredUsers.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                <img
                  src="https://api.dicebear.com/9.x/adventurer/svg?seed=EmptyClinic&backgroundColor=b6e3f4"
                  alt="No Patients"
                  className="w-20 h-20 rounded-full mx-auto mb-3 shadow-sm"
                />
                <p className="text-slate-700 font-bold">No matching patients found</p>
                <p className="text-slate-400 text-xs mb-4">
                  Add a new patient record to see them appear here instantly.
                </p>
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl"
                >
                  + Register New Patient
                </Button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredUsers.map((s, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:shadow-md hover:border-teal-100 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      {/* Cute Cartoon Patient Avatar */}
                      <img
                        src={
                          s.avatar ||
                          `https://api.dicebear.com/9.x/adventurer/svg?seed=${index}&backgroundColor=c0aede`
                        }
                        alt={s.name || "Patient"}
                        className="w-14 h-14 rounded-2xl object-cover shadow-sm border-2 border-white shrink-0"
                      />
                      <div>
                        {/* Your Existing UserDeatils Component */}
                        <UserDeatils {...s} />
                        <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-teal-500" />
                            {s.lastVisit || "Registered Today"}
                          </span>
                          {s.department && (
                            <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-600 font-medium">
                              {s.department}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                        ● {s.status || "Active"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: CARTOON SPECIALIST TEAM & DEPARTMENTS */}
          <div className="space-y-6">
            {/* Senior Medical Board Card */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-slate-900">Senior Medical Board</h2>
              <p className="text-xs text-slate-500 mb-5">Specialists available for consult</p>

              <div className="space-y-3.5">
                {[
                  {
                    name: "Dr. Vikram Sethi",
                    role: "Senior Cardiologist",
                    avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Vikram&backgroundColor=b6e3f4",
                    online: true
                  },
                  {
                    name: "Dr. Meera Krishnan",
                    role: "Chief Neurosurgeon",
                    avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Meera&backgroundColor=ffd5dc",
                    online: true
                  },
                  {
                    name: "Dr. Rohan Verma",
                    role: "Pediatric Specialist",
                    avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Rohan&backgroundColor=c0aede",
                    online: false
                  }
                ].map((doc, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/80 hover:bg-teal-50/50 transition"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={doc.avatar}
                        alt={doc.name}
                        className="w-11 h-11 rounded-2xl bg-white p-0.5 shadow-sm"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-500">{doc.role}</p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        doc.online
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {doc.online ? "Online" : "In OT"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Illustrated Pharmacy & Lab Promo Card */}
            <div className="rounded-3xl bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400 p-6 text-white shadow-md relative overflow-hidden">
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                    <Pill className="w-3 h-3" /> Fast-Track Lab
                  </span>
                  <h3 className="text-lg font-extrabold leading-snug">
                    Digital Lab & Pharmacy Sync
                  </h3>
                  <p className="text-xs text-white/90">
                    Instant e-prescriptions and automated blood report alerts.
                  </p>
                </div>
                <img
                  src="https://api.dicebear.com/9.x/bottts/svg?seed=MedBot&backgroundColor=ffffff"
                  alt="Hospital AI Assistant"
                  className="w-16 h-16 rounded-2xl bg-white/90 p-1.5 shadow-md shrink-0"
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* CLEAN MODAL FOR PATIENT REGISTRATION */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100">
            <div className="px-6 py-4 bg-gradient-to-r from-teal-600 to-emerald-500 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="https://api.dicebear.com/9.x/adventurer/svg?seed=NewPatient&backgroundColor=ffffff"
                  alt="New Patient"
                  className="w-10 h-10 rounded-xl bg-white p-0.5"
                />
                <div>
                  <h3 className="text-base font-bold">New Patient Admission</h3>
                  <p className="text-xs text-teal-100">Fill in details to register on dashboard</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full hover:bg-white/20 text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <UserForm addOn={addUser} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashBoard; 


















// import React from 'react'
// import UserCard  from '../components/UserCard' 
// import {Button} from '../components/ui/button' 
// import UserDeatils from '@/components/UserDeatils' 
// import UserForm from '@/components/UserForm' 
// import { useState,useEffect } from 'react' 


// const DashBoard = () => { 

//   const[users, setUsers]=useState([]); 

  
//   const addUser=(user)=>{
//     setUsers([...users,user]) 
//   } 
//   useEffect(()=>{ 
//     document.title="Total Patients: "+users.length 
//   },[users]) 
  
//   return (
//     <div className='rounded-lg bg-white m-4 p-4 flex border border-slate-200 text-slate-800'> 
//       <h1 className="text-3xl font-bold text-center flex">Hospital Dashboard</h1> 
//     <> 
//     <UserForm addOn={addUser}/> 
//     <p>Total Patients:{users.length}</p> 
//     {users.map((s,index)=>(
//     <UserDeatils key={index} {...s}/> 
//   ))} 
//     </>

//     </div>
    
//     // <div  className="grid grid-cols-3 shadow">
//     //   <h2 className="mb-5 text-2xl font-bold">
//     //     DashBoard 
//     //   </h2> 
      
//     //   <div className="flex-1 bg-gray-100 p-6 ">
//     //   <UserCard 
//     //   Name="Dev" 
//     //   roll="10" 
//     //   /> 
//     //   </div>
//     //   <div className="flex-1 bg-gray-100 p-6">
//     //   <UserCard 
//     //   Name="Pranish" 
//     //   roll="301" 
//     //   /> 
//     //   <div>
//     //   <Button>Add User</Button>
//     //   </div>
//     //   </div>
//     // </div>
//   )
// }

// export default DashBoard 
