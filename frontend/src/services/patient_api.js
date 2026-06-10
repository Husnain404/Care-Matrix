// src/services/patient_api.js
import axios from 'axios';

const BASE = 'http://localhost:3000/api/patients';
const TIMEOUT = 4000;
export default {
  // Fetch by MongoDB ID
  getById: (id) => axios.get(`${BASE}/${id}`,{TIMEOUT,TIMEOUT}),

  // Fetch by registrationNumber
  getByRegNumber: (regNum) => axios.get(`${BASE}/reg/${regNum}`),

  // (Optional) fetch all patients
  getAll:     ()     => axios.get(BASE),

  
};

