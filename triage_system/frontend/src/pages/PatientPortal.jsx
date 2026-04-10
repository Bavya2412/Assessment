import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitSymptoms, getPatientAppointments, getPatient } from '../api';

export default function PatientPortal() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetchingAppts, setFetchingAppts] = useState(false);
  const [error, setError] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [patientInfo, setPatientInfo] = useState(null);
  const [activeTab, setActiveTab] = useState('new'); // 'new' or 'profile'
  
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    symptoms: ''
  });

  const [trackPatientId, setTrackPatientId] = useState('');

  const handleFetchAppointments = async (e) => {
    if (e) e.preventDefault();
    if (!trackPatientId) return;
    
    setFetchingAppts(true);
    setAppointments([]);
    setPatientInfo(null);
    setError(null);
    try {
      const [apptData, authData] = await Promise.all([
        getPatientAppointments(trackPatientId),
        getPatient(trackPatientId)
      ]);
      setAppointments(apptData);
      setPatientInfo(authData);
      if (apptData.length === 0) {
        // We still show the profile, just with 0 appointments.
      }
    } catch (err) {
      setError("Failed to fetch profile. Please check patient ID.");
    } finally {
      setFetchingAppts(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.symptoms.trim().length < 10) {
      setError("Please describe your symptoms in more detail.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await submitSymptoms({
        ...formData,
        age: parseInt(formData.age)
      });
      navigate('/confirmation', { state: { result: response } });
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to process symptoms.");
    } finally {
      setLoading(false);
    }
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      confirmed: 'bg-green-100 text-green-700 border-green-200',
      pending: 'bg-amber-100 text-amber-700 border-amber-200',
      rejected: 'bg-red-100 text-red-700 border-red-200'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-bold border ${styles[status] || 'bg-slate-100'}`}>
        {status.toUpperCase()}
      </span>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pb-12">
      {/* Navigation Tabs */}
      <div className="flex justify-center mb-8">
        <div className="bg-slate-200/50 p-1 rounded-2xl inline-flex gap-1 glass">
          <button 
            onClick={() => { setActiveTab('new'); setError(null); }}
            className={`px-6 py-2.5 rounded-xl font-semibold transition-all ${activeTab === 'new' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            New Symptom Intake
          </button>
          <button 
            onClick={() => { setActiveTab('profile'); setError(null); }}
            className={`px-6 py-2.5 rounded-xl font-semibold transition-all ${activeTab === 'profile' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            My Profile
          </button>
        </div>
      </div>

      <div className="animate-in">
        {activeTab === 'new' ? (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-700 px-8 py-12 text-white text-center shadow-inner relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="w-20 h-20 bg-white/20 rounded-2xl rotate-3 flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20 relative z-10 shadow-xl">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                </svg>
              </div>
              <h1 className="text-3xl font-extrabold mb-3 tracking-tight relative z-10">AI Clinical Intake</h1>
              <p className="text-emerald-50 max-w-sm mx-auto text-sm opacity-90 leading-relaxed relative z-10">
                Describe your symptoms. Our advanced AI will evaluate your urgency and route you to a specialist.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-start gap-3 border border-red-100 animate-in">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 shrink-0">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    required
                    className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-4 py-3.5 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 uppercase tracking-widest ml-1">Age</label>
                    <input
                      required type="number"
                      className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-4 py-3.5 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                      placeholder="25"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 uppercase tracking-widest ml-1">Gender</label>
                    <select
                      className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-4 py-3.5 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                      value={formData.gender}
                      onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    >
                      <option>Male</option><option>Female</option><option>Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 uppercase tracking-widest ml-1">Symptom Description</label>
                <textarea
                  required rows="5"
                  className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-4 py-3.5 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all resize-none"
                  placeholder="Tell us what you're feeling..."
                  value={formData.symptoms}
                  onChange={(e) => setFormData({...formData, symptoms: e.target.value})}
                />
                <div className="flex justify-between items-center px-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">AI will analyze this text for clinical patterns</span>
                  <span className={`text-xs font-bold ${formData.symptoms.length < 10 ? 'text-amber-500' : 'text-sky-500'}`}>{formData.symptoms.length} chars</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl hover:shadow-emerald-200 active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 border border-emerald-400"
              >
                {loading ? <span className="spinner border-white/30 border-l-white"></span> : 'Evaluate & Find Specialist'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="max-w-md mx-auto">
              <form onSubmit={handleFetchAppointments} className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter Patient ID (e.g. 1)" 
                  className="flex-1 rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 focus:outline-none focus:border-emerald-500 transition-all shadow-sm"
                  value={trackPatientId}
                  onChange={(e) => setTrackPatientId(e.target.value)}
                />
                <button type="submit" className="bg-emerald-600 text-white px-6 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-md">
                  View Profile
                </button>
              </form>
            </div>
            
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-start gap-3 border border-red-100 max-w-md mx-auto animate-in">
                 <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {!fetchingAppts && patientInfo && (
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex items-center justify-between animate-in">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 text-white font-black text-2xl uppercase">
                    {patientInfo.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-800">{patientInfo.name}</h2>
                    <p className="text-sm font-bold text-slate-500">{patientInfo.age} years old • {patientInfo.gender}</p>
                  </div>
                </div>
                <div className="text-right bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Appointments</p>
                  <p className="text-3xl font-black text-indigo-600 leading-none">{appointments.length}</p>
                </div>
              </div>
            )}

            {fetchingAppts && (
              <div className="flex justify-center p-12">
                <div className="spinner"></div>
              </div>
            )}

            {!fetchingAppts && appointments.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {appointments.map(appt => (
                  <div key={appt.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 card-hover animate-in">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border-2 border-white shadow-sm">
                          {appt.doctor.image_url ? (
                            <img src={appt.doctor.image_url} alt="Doc" className="w-full h-full object-cover" />
                          ) : (
                            <img src={`/doctor_${(appt.doctor.name.length % 3) + 1}.png`} alt="Doc" className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800">{appt.doctor.name}</h3>
                          <p className="text-xs font-semibold text-sky-600 uppercase tracking-widest">{appt.doctor.department}</p>
                        </div>
                      </div>
                      <StatusBadge status={appt.status} />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <span className="font-medium">{new Date(appt.appointment_date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Clinical Notes</p>
                        <p className="text-sm text-slate-700 line-clamp-2 leading-relaxed">{appt.clinical_notes}</p>
                      </div>
                      {appt.recommendations && (
                        <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 mt-2">
                          <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1">Recommendations & First Aid</p>
                          <p className="text-sm text-amber-800 font-medium whitespace-pre-line">{appt.recommendations.replace('Recommendation:', '').trim()}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!fetchingAppts && (!patientInfo) && trackPatientId && !error && (
              <div className="text-center p-12 bg-white rounded-3xl border border-dashed border-slate-300 text-slate-400">
                Enter your ID and click View Profile to load your details.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
