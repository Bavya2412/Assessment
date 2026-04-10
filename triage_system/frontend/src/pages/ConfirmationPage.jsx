import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Clock, CalendarHeart, AlertTriangle, ArrowLeft } from 'lucide-react';

export default function ConfirmationPage() {
  const location = useLocation();
  const result = location.state?.result;

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-center animate-in">
        <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mb-8 rotate-3">
          <AlertTriangle size={40} />
        </div>
        <h2 className="text-3xl font-black text-slate-800">Session Expired</h2>
        <p className="text-slate-500 mt-2 mb-8">We couldn't find your intake details.</p>
        <Link to="/" className="bg-sky-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-sky-700 transition-all shadow-lg hover:shadow-sky-100 flex items-center gap-2">
          <ArrowLeft size={18} /> Return to Portal
        </Link>
      </div>
    );
  }

  const isPending = result.status === 'pending';

  return (
    <div className="max-w-3xl mx-auto px-4 pb-20 animate-in">
      <div className="bg-white rounded-[3rem] shadow-2xl shadow-sky-100/50 overflow-hidden border border-slate-100 relative">
        <div className={`h-4 ${isPending ? 'bg-amber-400' : 'bg-green-500'}`}></div>
        
        <div className="p-12 text-center">
          {isPending ? (
            <div className="mb-10">
              <div className="mx-auto w-24 h-24 bg-amber-50 text-amber-500 rounded-[2rem] flex items-center justify-center mb-8 rotate-6 shadow-inner">
                <Clock size={48} strokeWidth={2.5} />
              </div>
              <h1 className="text-4xl font-black text-slate-800 mb-4 tracking-tight">Review in Progress</h1>
              <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">
                Your case marked as <span className="text-amber-600 font-bold">{result.urgency}</span> status and requires physician verification.
              </p>
            </div>
          ) : (
            <div className="mb-10">
              <div className="mx-auto w-24 h-24 bg-green-50 text-green-500 rounded-[2rem] flex items-center justify-center mb-8 -rotate-6 shadow-inner">
                <CheckCircle2 size={48} strokeWidth={2.5} />
              </div>
              <h1 className="text-4xl font-black text-slate-800 mb-4 tracking-tight">Appointment Set</h1>
              <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">
                Your triage is complete! A <span className="text-green-600 font-bold">{result.assigned_department}</span> specialist has been reserved.
              </p>
            </div>
          )}

          {/* Patient ID Card */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white mb-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/20 rounded-full -mr-10 -mt-10 blur-2xl group-hover:bg-sky-500/30 transition-all"></div>
            <div className="relative z-10 flex flex-col items-center">
              <span className="text-sky-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Unique Patient Token</span>
              <div className="text-5xl font-black tracking-tighter mb-4">{result.patient_id}</div>
              <p className="text-slate-400 text-xs font-medium max-w-[200px]">Use this ID to track your appointment status in the Patient Portal.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left border-t border-slate-100 pt-10">
            <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Routing</p>
               <p className="text-lg font-bold text-slate-800">{result.assigned_department}</p>
            </div>
            <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Priority</p>
               <p className={`text-lg font-bold ${result.urgency === 'Critical' ? 'text-red-500' : 'text-sky-600'}`}>{result.urgency}</p>
            </div>
          </div>

          {result.recommendations && (
             <div className="mt-8 bg-amber-50/80 p-6 rounded-2xl border border-amber-100 text-left">
                <p className="text-xs font-black text-amber-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" /></svg>
                   Recommendations & Next Steps
                </p>
                <div className="text-sm text-amber-800 font-medium whitespace-pre-line leading-relaxed">
                   {result.recommendations.replace('Recommendation:', '').trim()}
                </div>
             </div>
          )}

          <div className="mt-10 space-y-4">
            <Link to="/patient" className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold py-5 rounded-3xl transition-all flex items-center justify-center gap-3">
              <ArrowLeft size={20} /> Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
