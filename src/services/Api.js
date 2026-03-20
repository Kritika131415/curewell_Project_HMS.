import axios from "axios";

const API = "http://localhost:5000/";

const api = axios.create({ baseURL: API });


export const getDoctors = () => api.get("/doctors");
export const addDoctor = (data) => api.post("/add-doctors", data);
export const updateDoctor = (id, data) => api.put(`/doctors/${id}`, data);
export const deleteDoctor = (id) => api.delete(`/doctors/${id}`);

export const getSpecializations = () => api.get("/specializations");
export const getTodaysSurgeries = () => api.get("/surgeries/today");
export const updateSurgery = (id, data) => api.put(`/surgeries/${id}`, data);

export default api;