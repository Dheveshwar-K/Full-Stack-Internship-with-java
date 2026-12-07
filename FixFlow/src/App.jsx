
import { Link, Route, Routes } from "react-router-dom";

import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Issues from "./pages/Issues";
import WorkOrders from "./pages/WorkOrders";
import Technicians from "./pages/Technicians";
import Facilities from "./pages/Facilities";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Sidebar from "./components/layout/Sidebar";
import About from "./components/layout/About";
import Users from "./components/layout/Users";
import Crash from "./pages/Crash";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <div className="flex min-h-screen bg-purple-100">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            }
          />
          <Route path="/issues" element={<Issues />} />
          <Route path="/work-orders" element={<WorkOrders />} />
          <Route path="/technicians" element={<Technicians />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/about" element={<About />} />
          <Route path="/user" element={<Users />} />
          <Route path="/student" element={<Users />} />
          <Route path="/setting" element={<Settings />} />
          <Route path="/crash" element={<Crash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="*"
            element={
              <section className="p-8">
                <h1 className="text-2xl font-bold">Page not found</h1>
                <Link className="mt-4 inline-block text-indigo-700 underline" to="/">
                  Return to dashboard
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
