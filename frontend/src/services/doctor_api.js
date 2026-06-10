// src/services/doctor_api.js
import axios from 'axios';
const BASE = 'http://localhost:3000/api/doctors';

export default {
  getAll:    ()     => axios.get(BASE),
  getById:   id     => axios.get(`${BASE}/${id}`),
  create: (doctor) => axios.post(BASE, doctor),
  update: (doctorId, doctor) => axios.put(`${BASE}/${doctorId}`, doctor),
  remove: (doctorId) => axios.delete(`${BASE}/${doctorId}`),
};
