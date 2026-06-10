import axios from 'axios';

// Base URL for all lab test related API requests
const BASE = "http://localhost:3000/api/labtests";

export function createLabTest({ patientId, doctorId, testIds }) {
  return axios
    .post(`${BASE}/create`, { patientId, doctorId, testIds })
    .then(res => res.data.data);
}

export function getLabTestByLabNumber(labNumber) {
  return axios
    .get(`${BASE}/${labNumber}`)
    .then(res => res.data.data);
}

export function updateLabTest(labTestId, { testIds }) {
  return axios
    .put(`${BASE}/${labTestId}`, { testIds })
    .then(res => res.data.data);
}

export function updateTestResults(labNumber, results) {
  return axios
    .put(`${BASE}/update/${labNumber}`, { results })
    .then(res => res.data.data);
}


