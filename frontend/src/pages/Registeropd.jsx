import { useState, useEffect } from "react";
import axios from "axios";
import Swal from 'sweetalert2';

const Registeropd = () => {
  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    remarks: "",
  });

  const [doctors, setDoctors] = useState([]);
  const [patientDetails, setPatientDetails] = useState({
    regNumber: "",
    name: "",
    age: "",
    gender: "",
  });
  const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);

  // Fetch all doctors on load
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/doctors");
        // Handle different response structures
        const doctorsData = Array.isArray(res.data) 
          ? res.data 
          : (Array.isArray(res.data.doctors) 
            ? res.data.doctors 
            : []);
        
        setDoctors(doctorsData);
      } catch (err) {
        console.error("Error fetching doctors:", err);
        setDoctors([]);
      }
    };

    fetchDoctors();
  }, []);

  // Handle form field change
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "regNumber") {
      setPatientDetails({...patientDetails, regNumber: value});
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Fetch patient by registration number
  const handleFetchPatient = async () => {
    if (!patientDetails.regNumber) {
      alert("Please enter registration number");
      return;
    }

    try {
      const res = await axios.get(`http://localhost:3000/api/patients/reg/${patientDetails.regNumber}`);
      const patient = res.data;
      setFormData(prev => ({...prev, patientId: patient._id}));
      setPatientDetails({
        regNumber: patient.registrationNumber,
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
      });
    } catch (err) {
      alert("Patient not found!");
      console.error(err);
    }
  };

  // Submit OPD visit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.patientId || !formData.doctorId) {
      Swal.fire({
                title: 'Error',
                text: `Please fetch patient and select doctor.`,
                icon: 'error',
                confirmButtonText: 'OK'
              });
      return;
    }

    try {
      const visitData = {
        patientId: formData.patientId,
        doctorId: formData.doctorId,
        remarks: formData.remarks,
        visitDate: visitDate
      };

      const res = await axios.post("http://localhost:3000/api/opds", visitData);
 Swal.fire({
        title: 'Registration Successful!',
        text: `OPD visit registered successfully!`,
        icon: 'success'
      });
      // Reset form
      setFormData({
        patientId: "",
        doctorId: "",
        remarks: "",
      });
      setPatientDetails({
        regNumber: "",
        name: "",
        age: "",
        gender: "",
      });
    } catch (err) {
      console.error("Error registering OPD:", err);
        Swal.fire({
              icon: 'error',
              title: 'Failed to register OPD',
              confirmButtonText: 'OK'
            });
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4 rounded-lg">
      <div className="bg-white rounded-lg shadow-lg p-8 w-[90%] max-w-xl">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Register OPD Visit
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Information Section */}
          <div className="border-b pb-4 mb-4">
            <h3 className="text-lg font-medium text-gray-800 mb-3">Patient Details</h3>
            
            {/* Registration Number */}
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Registration Number
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  name="regNumber"
                  value={patientDetails.regNumber}
                  onChange={handleChange}
                  required
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter patient registration number"
                />
                <button
                  type="button"
                  onClick={handleFetchPatient}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                >
                  Fetch
                </button>
              </div>
            </div>

            {/* Patient Name */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={patientDetails.name || ""}
                  disabled
                  className="w-full px-4 py-2 border rounded-lg bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                <input
                  type="text"
                  value={patientDetails.age || ""}
                  disabled
                  className="w-full px-4 py-2 border rounded-lg bg-gray-100"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <input
                type="text"
                value={patientDetails.gender || ""}
                disabled
                className="w-full px-4 py-2 border rounded-lg bg-gray-100"
              />
            </div>
          </div>

          {/* Visit Information Section */}
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">Visit Details</h3>

            {/* Doctor Selection */}
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Doctor
              </label>
              <select
                name="doctorId"
                value={formData.doctorId}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor._id}>
                    {doctor.d_name} ({doctor.specialization})
                  </option>
                ))}
              </select>
            </div>

            {/* Visit Date */}
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Visit Date
              </label>
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Remarks */}
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Remarks
              </label>
              <textarea
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
                placeholder="Enter any remarks about the visit"
              ></textarea>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-300"
          >
            Register OPD Visit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registeropd;
