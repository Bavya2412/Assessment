import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

export const submitSymptoms = async (data) => {
  const response = await api.post('/submit-symptoms', data);
  return response.data;
};

export const getPendingApprovals = async () => {
  const response = await api.get('/pending-approvals');
  return response.data;
};

export const submitDoctorApproval = async (appointmentId, action, first_aid_instructions = "") => {
  const response = await api.post(`/doctor-approval/${appointmentId}`, { action, first_aid_instructions });
  return response.data;
};

export const getDoctors = async () => {
  const response = await api.get('/doctors');
  return response.data;
};

export const getPatientAppointments = async (patientId) => {
  const response = await api.get(`/patient/${patientId}/appointments`);
  return response.data;
};

export const getPatient = async (patientId) => {
  const response = await api.get(`/patient/${patientId}`);
  return response.data;
};

export const getAllAppointments = async () => {
  const response = await api.get(`/appointments`);
  return response.data;
};

export const getApprovedAppointments = async () => {
  const response = await api.get(`/approved-appointments`);
  return response.data;
};

export default api;
