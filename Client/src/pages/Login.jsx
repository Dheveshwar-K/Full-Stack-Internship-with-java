import React, { useState } from "react";
import { loginUser } from "../services/UserApi";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Activity,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  HeartPulse,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Stethoscope,
  UserCog,
  Syringe
} from "lucide-react";

const ROLE_THEMES = {
  doctor: {
    label: "Doctor",
    icon: Stethoscope,
    badge: "Chief Medical Officer Access",
    title: "Precision Care & Live Diagnostics",
    subtitle: "Review patient vitals, lab imaging, and surgical schedules in real time.",
    accent: "from-teal-500 to-emerald-500",
    pillBg: "bg-teal-400/20 text-teal-100",
    avatarSeed: "DrAarav",
    statLabel: "Active Rounds",
    statValue: "14 Patients"
  },
  nurse: {
    label: "Nurse",
    icon: Syringe,
    badge: "Ward & Triage Station",
    title: "Seamless Ward & Bed Coordination",
    subtitle: "Update medication logs, triage admissions, and monitor ICU telemetry.",
    accent: "from-cyan-500 to-teal-500",
    pillBg: "bg-cyan-400/20 text-cyan-100",
    avatarSeed: "NurseDiya",
    statLabel: "Ward Occupancy",
    statValue: "78% Optimal"
  },
  admin: {
    label: "Admin",
    icon: UserCog,
    badge: "Hospital Operations Control",
    title: "Smart Healthcare Command Center",
    subtitle: "Manage specialist rosters, department analytics, and billing workflows.",
    accent: "from-indigo-500 to-teal-500",
    pillBg: "bg-indigo-400/20 text-indigo-100",
    avatarSeed: "AdminVikram",
    statLabel: "On-Duty Staff",
    statValue: "42 Active"
  }
};

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("doctor");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  const currentTheme = ROLE_THEMES[selectedRole];

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const response = await loginUser({
        email: email,
        password: password
      });
      setStatusMessage({
        type: "success",
        text: response.message || "Welcome back! Redirecting to Hospital Dashboard..."
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.response?.data?.message || error.message || "Invalid credentials. Please try again."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#f4f7fe] flex items-center justify-center p-4 md:p-8 font-sans">
      {/* MAIN SPLIT AUTH CONTAINER */}
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl shadow-slate-200/80 border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        
        {/* LEFT PANEL: UNIQUE 3D-ILLUSTRATED MEDICAL SCENE (5 Columns) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-800 p-8 md:p-9 text-white flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle Architectural Medical Backdrop Texture */}
          <img
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80"
            alt="Medical Technology"
            className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-luminosity pointer-events-none"
          />

          {/* Glowing Ambient Orbs */}
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-emerald-400/20 blur-2xl pointer-events-none"></div>
          <div className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-indigo-500/25 blur-2xl pointer-events-none"></div>

          {/* Top Brand Header */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/15">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-400 to-emerald-300 text-slate-900 flex items-center justify-center shadow-sm">
                <Activity className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-extrabold text-sm tracking-tight block leading-none">
                  FixFlow OS
                </span>
                <span className="text-[10px] text-teal-200 uppercase tracking-wider font-semibold">
                  Clinical Suite
                </span>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              v2.4 Live
            </span>
          </div>

          {/* UNIQUE CUSTOM VECTOR + 3D AVATAR COMPOSITION */}
          <div className="relative z-10 my-7">
            <div className="relative mx-auto max-w-[270px]">
              
              {/* Custom SVG Medical Cross & Pulse Backdrop */}
              <svg
                viewBox="0 0 260 200"
                className="w-full h-auto drop-shadow-2xl"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Glassmorphic Card Base */}
                <rect
                  x="20"
                  y="16"
                  width="220"
                  height="168"
                  rx="28"
                  fill="url(#cardGrad)"
                  fillOpacity="0.22"
                  stroke="white"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                />
                {/* Soft Medical Cross Watermark */}
                <path
                  d="M118 42H142V66H166V90H142V114H118V90H94V66H118V42Z"
                  fill="white"
                  fillOpacity="0.08"
                />
                {/* Animated-Style ECG Heartbeat Line */}
                <path
                  d="M36 142H78L90 120L106 162L122 108L136 150L148 134H224"
                  stroke="#34D399"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient id="cardGrad" x1="20" y1="16" x2="240" y2="184" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFFFFF" />
                    <stop offset="1" stopColor="#2DD4BF" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Floating 3D Character Portrait Centered Over SVG */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-24 rounded-3xl bg-gradient-to-b from-amber-100 to-orange-100 p-1.5 shadow-xl border-2 border-white/60">
                <img
                  src={`https://api.dicebear.com/9.x/micah/svg?seed=${currentTheme.avatarSeed}&backgroundColor=ffdfbf`}
                  alt={currentTheme.label}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>

              {/* Floating Top-Left Mini Pill */}
              <div className="absolute -left-3 top-10 bg-white/95 text-slate-800 px-3 py-1.5 rounded-2xl shadow-lg flex items-center gap-2 border border-white">
                <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center">
                  <HeartPulse className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase text-slate-400 leading-none">Vitals</p>
                  <p className="text-[11px] font-extrabold text-slate-800">98 BPM</p>
                </div>
              </div>

              {/* Floating Bottom-Right Mini Pill */}
              <div className="absolute -right-3 bottom-7 bg-slate-900/90 backdrop-blur-md text-white px-3 py-1.5 rounded-2xl shadow-lg border border-white/15">
                <p className="text-[9px] font-semibold uppercase text-teal-300 leading-none">
                  {currentTheme.statLabel}
                </p>
                <p className="text-xs font-extrabold mt-0.5">{currentTheme.statValue}</p>
              </div>
            </div>

            {/* Dynamic Copy Based on Selected Role */}
            <div className="text-center mt-4 space-y-2">
              <span className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full ${currentTheme.pillBg}`}>
                {currentTheme.badge}
              </span>
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight leading-snug">
                {currentTheme.title}
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed max-w-xs mx-auto">
                {currentTheme.subtitle}
              </p>
            </div>
          </div>

          {/* Bottom Security Footer */}
          <div className="relative z-10 bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 flex items-center justify-between">
            <div className="flex items-center -space-x-2">
              {["Maya", "Rohan", "Zara"].map((seed) => (
                <img
                  key={seed}
                  src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${seed}&backgroundColor=b6e3f4`}
                  alt={seed}
                  className="w-8 h-8 rounded-full border-2 border-teal-700 bg-white"
                />
              ))}
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-white flex items-center justify-end gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> 256-Bit Encrypted
              </p>
              <p className="text-[10px] text-teal-200">Verified Hospital Network</p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: CLEAN STANDARD LOGIN FORM (7 Columns) */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            
            {/* Header */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 mb-3">
                <Sparkles className="w-3.5 h-3.5" /> FixFlow Hospital Management
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Welcome Back
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Select your role and sign in to access your workspace.
              </p>
            </div>

            {/* Interactive Role Selector Pills */}
            <div className="grid grid-cols-3 gap-2.5 p-1.5 bg-slate-100 rounded-2xl mb-6">
              {Object.entries(ROLE_THEMES).map(([key, item]) => {
                const IconComponent = item.icon;
                const isActive = selectedRole === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedRole(key)}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      isActive
                        ? "bg-white text-teal-700 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Inline Status Feedback Banner */}
            {statusMessage.text && (
              <div
                className={`mb-5 p-4 rounded-2xl text-sm font-medium flex items-start gap-3 border ${
                  statusMessage.type === "success"
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : "bg-rose-50 text-rose-800 border-rose-200"
                }`}
              >
                {statusMessage.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email Field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  {currentTheme.label} Email
                </label>
                <div className="relative">
                  <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder={`${selectedRole}@fixflowhospital.com`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 rounded-2xl text-sm text-slate-900 outline-none transition"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-xs font-semibold text-teal-600 hover:text-teal-700 hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 rounded-2xl text-sm text-slate-900 outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-xs font-medium text-slate-600">
                    Keep me signed in on this workstation
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-700 hover:to-emerald-600 text-white font-bold text-sm shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2 transition disabled:opacity-70 cursor-pointer mt-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Verifying Credentials...
                  </>
                ) : (
                  <>
                    Sign In as {currentTheme.label}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Footer Note */}
            <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>New to FixFlow Hospital?</span>
              <a
                href="/register"
                className="font-bold text-teal-600 hover:text-teal-700 hover:underline"
              >
                Create Staff Account →
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;