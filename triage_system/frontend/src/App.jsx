import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import LoginPage from './pages/LoginPage';
import PatientPortal from './pages/PatientPortal';
import DoctorDashboard from './pages/DoctorDashboard';
import ConfirmationPage from './pages/ConfirmationPage';
import { Home, Stethoscope, Settings, HelpCircle, Bell, Menu, X, PlusCircle, LayoutDashboard } from 'lucide-react';
import './index.css';

function Navigation() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isPatientView = location.pathname === '/patient' || location.pathname === '/confirmation';
  const isDoctorView = location.pathname === '/doctor';

  if (location.pathname === '/') {
    return (
      <Routes>
        <Route path="/" element={<LoginPage />} />
      </Routes>
    );
  }

  return (
    <>
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 sticky top-0 h-screen transition-all shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)]">
        <div className="h-20 flex items-center px-8 border-b border-slate-100/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-sky-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/30">
              <PlusCircle className="text-white w-6 h-6" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-slate-800">
              Triage<span className="text-sky-500">AI</span>
            </span>
          </div>
        </div>

        <div className="flex-1 py-8 px-4 space-y-2">
           {isPatientView && (
             <>
               <p className="px-4 text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Patient Area</p>
               <Link to="/patient" className="flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all bg-emerald-50 text-emerald-600 shadow-sm border border-emerald-100/50">
                 <Home className="w-5 h-5 text-emerald-500" />
                 Patient Portal
               </Link>
             </>
           )}
           {isDoctorView && (
             <>
              <p className="px-4 text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Physician Area</p>
              <Link to="/doctor" className="flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all bg-indigo-50 text-indigo-600 shadow-sm border border-indigo-100/50">
                <LayoutDashboard className="w-5 h-5 text-indigo-500" />
                Doctor Dashboard
              </Link>
             </>
           )}
        </div>

        <div className="p-4 border-t border-slate-100/50 space-y-2">
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all">
             <Settings className="w-5 h-5 text-slate-400" /> Settings
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all">
             <HelpCircle className="w-5 h-5 text-slate-400" /> Help Center
          </button>
        </div>
      </aside>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
              <PlusCircle className="text-white w-5 h-5" />
            </div>
            <span className="font-extrabold text-xl">Triage<span className="text-sky-500">AI</span></span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="py-6 px-4 space-y-2">
           {isPatientView && (
             <Link to="/patient" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 px-4 py-3 rounded-xl font-bold bg-emerald-50 text-emerald-600">
               <Home className="w-5 h-5" /> Patient Portal
             </Link>
           )}
           {isDoctorView && (
             <Link to="/doctor" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 px-4 py-3 rounded-xl font-bold bg-indigo-50 text-indigo-600">
               <LayoutDashboard className="w-5 h-5" /> Doctor Dashboard
             </Link>
           )}
        </div>
      </div>
      
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-4">
             <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-xl">
               <Menu className="w-6 h-6" />
             </button>
             <h2 className="text-lg font-black text-slate-800 capitalize hidden sm:block">
               {location.pathname === '/patient' ? 'Patient Portal' : location.pathname === '/doctor' ? 'Doctor Dashboard' : 'Application'}
             </h2>
          </div>
          <div className="flex items-center gap-4">
             <button className="relative p-2.5 text-slate-400 hover:bg-slate-50 rounded-full transition-all">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
             </button>
             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
                <img src="/doctor_1.png" alt="Profile" className="w-full h-full object-cover" />
             </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto bg-slate-50/50">
          <Routes>
            <Route path="/patient" element={<PatientPortal />} />
            <Route path="/doctor" element={<DoctorDashboard />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-sky-100 selection:text-sky-900">
        <Navigation />
      </div>
    </BrowserRouter>
  );
}

export default App;
