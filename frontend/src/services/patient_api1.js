import axios from 'axios';

const patientApi = axios.create({
  getByReg: regNo => axios.get(`/api/patients/reg/${regNo}`),
  baseURL: 'http://localhost:3000/api/patients',
});

export default patientApi;