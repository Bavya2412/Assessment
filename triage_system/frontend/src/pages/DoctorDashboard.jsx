import { useState, useEffect } from 'react';
import { getPendingApprovals, submitDoctorApproval, getAllAppointments, getApprovedAppointments } from '../api';

export default function DoctorDashboard() {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});
  const [firstAidTexts, setFirstAidTexts] = useState({});
  const [stats, setStats] = useState({ totalAppointments: 0, uniquePatients: 0 });
  const [approvedPatients, setApprovedPatients] = useState([]);

  const fetchApprovals = async () => {
    try {
      const data = await getPendingApprovals();
      setApprovals(data);
      const allAppts = await getAllAppointments();
      const uniquePatients = new Set(allAppts.map(a => a.patient_id)).size;
      setStats({ totalAppointments: allAppts.length, uniquePatients });
      
      const approvedData = await getApprovedAppointments();
      setApprovedPatients(approvedData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovals();
    const interval = setInterval(fetchApprovals, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAction = async (apptId, action) => {
    setActionLoading(prev => ({...prev, [apptId]: action}));
    try {
      const firstAidInfo = firstAidTexts[apptId] || "";
      await submitDoctorApproval(apptId, action, firstAidInfo);
      setFirstAidTexts(prev => ({...prev, [apptId]: ""}));
      await fetchApprovals();
    } catch (error) {
      alert("Failed to process action.");
    } finally {
      setActionLoading(prev => ({...prev, [apptId]: null}));
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex items-center gap-5">
           <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center">
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
           </div>
           <div>
             <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Status</p>
             <p className="text-xl font-bold text-slate-800">Online & Ready</p>
           </div>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex items-center gap-5">
           <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${approvals.length > 0 ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}`}>
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
           </div>
           <div>
             <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Pending Approvals</p>
             <p className="text-xl font-bold text-slate-800">{approvals.length} Requests</p>
           </div>
        </div>
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex items-center justify-between">
           <div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Patients / Appts</p>
             <p className="text-3xl font-black text-indigo-600 leading-none">
                {stats.uniquePatients} <span className="text-xl text-slate-300 font-bold">/</span> {stats.totalAppointments}
             </p>
           </div>
           <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
           </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-2">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Physician Worklist</h1>
          <p className="text-slate-500 font-medium">Verify clinical assessments for critical triages.</p>
        </div>
        <div className="flex items-center gap-2">
           <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
           <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Live Updates</span>
        </div>
      </div>

      {/* Content */}
      {loading && approvals.length === 0 ? (
        <div className="flex justify-center items-center p-24">
          <div className="spinner"></div>
        </div>
      ) : approvals.length === 0 ? (
        <div className="bg-white p-20 text-center rounded-[3rem] border-2 border-dashed border-slate-200 shadow-sm animate-in">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-green-50 text-green-500 mb-6 rotate-3">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12">
               <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
             </svg>
          </div>
          <h3 className="text-2xl font-black text-slate-800">Clear Workspace</h3>
          <p className="text-slate-400 font-medium mt-2 max-w-sm mx-auto">No pending triage requests require your review at this time.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {approvals.map((item) => (
            <div key={item.request_id} className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden flex flex-col card-hover animate-in">
              <div className="bg-red-500/5 px-6 py-4 flex items-center justify-between border-b border-red-500/10">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                  <span className="text-red-600 font-black text-[10px] uppercase tracking-[0.2em]">Urgent Review Required</span>
                </div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Case ID #{item.appointment_id}</span>
              </div>

              <div className="p-8 flex-1 space-y-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner">
                      {item.patient_name.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-slate-800">{item.patient_name}</h2>
                      <p className="text-sm font-semibold text-slate-400">{item.patient_age} years • {item.urgency}</p>
                    </div>
                  </div>
                  <div className="w-14 h-14 rounded-full overflow-hidden border-4 border-slate-50 shadow-sm">
                    {item.doctor_image ? (
                        <img src={item.doctor_image} alt="Doc" className="w-full h-full object-cover" />
                    ) : (
                        <img src={`/doctor_${(item.assigned_doctor.length % 3) + 1}.png`} alt="Doc" className="w-full h-full object-cover" />
                    )}
                  </div>
                </div>

                <div className="bg-slate-50/80 rounded-[2rem] p-6 border border-slate-100/50">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">AI Clinical Summary</p>
                  <p className="text-slate-700 text-sm leading-relaxed font-medium capitalize-first">{item.clinical_notes}</p>
                </div>

                <div className="bg-amber-50/50 rounded-[2rem] p-6 border border-amber-100/50">
                  <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-3">Provide First Aid / Instructions</p>
                  <textarea 
                    placeholder="Enter immediate instructions for the patient (e.g. Please take baby aspirin now and wait for ambulance)..."
                    rows="2"
                    className="w-full bg-white border border-amber-200/60 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 ring-amber-400 shadow-sm transition-all resize-none"
                    value={firstAidTexts[item.appointment_id] || ''}
                    onChange={(e) => setFirstAidTexts(prev => ({...prev, [item.appointment_id]: e.target.value}))}
                  />
                </div>

                <div className="flex items-center gap-3 p-1">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  </div>
                  <span className="text-xs font-bold text-slate-500">Assigned To: <span className="text-sky-600 font-black uppercase tracking-tight">{item.assigned_doctor}</span></span>
                </div>
              </div>

              <div className="p-6 pt-0 flex gap-3">
                <button
                  onClick={() => handleAction(item.appointment_id, 'approved')}
                  disabled={!!actionLoading[item.appointment_id]}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-green-200/50 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
                >
                  {actionLoading[item.appointment_id] === 'approved' ? <span className="spinner w-5 h-5 border-white/30 border-l-white"></span> : 'CONFIRM'}
                </button>
                <button
                  onClick={() => handleAction(item.appointment_id, 'rejected')}
                  disabled={!!actionLoading[item.appointment_id]}
                  className="flex-1 bg-slate-100 hover:bg-red-50 hover:text-red-500 text-slate-600 font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
                >
                  {actionLoading[item.appointment_id] === 'rejected' ? <span className="spinner w-5 h-5 border-red-500/30 border-l-red-500"></span> : 'REJECT'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Approved Patients History */}
      {!loading && approvedPatients.length > 0 && (
        <div className="mt-12 space-y-6 animate-in">
          <div className="flex items-center justify-between px-2 pt-6 border-t border-slate-200">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Your Confirmed Patients</h2>
              <p className="text-slate-500 font-medium">History of patients you've successfully triaged.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {approvedPatients.map(item => (
              <div key={item.appointment_id} className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center font-black text-xl">
                  {item.patient_name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800">{item.patient_name}</h3>
                  <p className="text-xs font-semibold text-slate-500">{item.patient_age} yrs • {item.urgency}</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(item.appointment_date).toLocaleDateString()}</p>
                   <span className="inline-block mt-1 px-2 py-0.5 bg-green-50 text-green-600 rounded-lg text-xs font-bold border border-green-200">APPROVED</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
