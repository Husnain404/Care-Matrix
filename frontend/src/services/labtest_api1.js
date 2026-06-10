import axios from "axios";
const BASE = "http://localhost:3000/api/labtests";
export default {
  // Create new LabTest → returns the created object
  create: ({ patientId, doctorId, testIds }) =>
    axios
      .post(`${BASE}/create`, { patientId, doctorId, testIds })
      .then((res) => res.data.data),

  // Fetch by labNumber → returns the full LabTest
  getByLabNumber: (labNumber) =>
    axios.get(`${BASE}/${labNumber}`).then((res) => res.data.data),

  // Update an existing LabTest by its Mongo _id
  update: (labTestId, { testIds }) =>
    axios.put(`${BASE}/${labTestId}`, { testIds }).then((res) => res.data.data),

  updateTestResults: (labNumber, results) =>
    axios
      .put(`${BASE}/${labNumber}/results`, { results })
      .then((res) => res.data.data),
};
