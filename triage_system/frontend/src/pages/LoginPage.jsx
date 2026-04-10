import { Link } from 'react-router-dom';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden p-4">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 flex items-center justify-center">
        <div className="w-[800px] h-[800px] bg-sky-200/40 rounded-full blur-3xl absolute top-1/4 -translate-y-1/2 -left-48 animate-pulse shadow-2xl"></div>
        <div className="w-[600px] h-[600px] bg-indigo-200/40 rounded-full blur-3xl absolute bottom-0 right-0 translate-x-1/4 animate-pulse delay-700"></div>
      </div>

      <div className="max-w-4xl w-full z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white/70 backdrop-blur-2xl rounded-[3rem] p-8 md:p-12 shadow-2xl border border-white/80">
        <div className="space-y-6 flex flex-col justify-center text-center md:text-left">
          <div className="inline-flex items-center gap-3 justify-center md:justify-start">
            <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-sky-600 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/30">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
            </div>
            <span className="font-extrabold text-4xl tracking-tight text-slate-800">
              Triage<span className="text-sky-500">AI</span>
            </span>
          </div>
          <h1 className="text-3xl font-black text-slate-800">Welcome to Advanced Clinical Triage</h1>
          <p className="text-slate-500 font-medium leading-relaxed max-w-sm mx-auto md:mx-0">
            Securely access your personalized medical portal. Please identify your role to proceed to the secure environment.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <Link to="/patient" className="group bg-white hover:bg-slate-50 p-6 rounded-[2rem] border-2 border-slate-100 hover:border-sky-300 transition-all flex items-center gap-6 shadow-sm hover:shadow-xl hover:shadow-sky-100">
            <div className="w-16 h-16 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Patient Login</h3>
              <p className="text-sm font-semibold text-slate-400">Access your appointments & symptoms</p>
            </div>
          </Link>

          <Link to="/doctor" className="group bg-white hover:bg-slate-50 p-6 rounded-[2rem] border-2 border-slate-100 hover:border-indigo-300 transition-all flex items-center gap-6 shadow-sm hover:shadow-xl hover:shadow-indigo-100">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Doctor Portal</h3>
              <p className="text-sm font-semibold text-slate-400">Manage triage and approvals</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
