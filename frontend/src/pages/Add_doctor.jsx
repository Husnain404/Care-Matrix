import React, { useState, useEffect } from "react";
import doctorAPI from "../services/doctor_api";
import Swal from 'sweetalert2';

const Adddoctor = () => {
  const [doctorList, setDoctorList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [doctorData, setDoctorData] = useState({
    d_name: "",
    d_gender: "",
    specialization: "",
    email: "",
    d_phone: "",
  });

  // Fetch all doctors when component mounts
  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await doctorAPI.getAll();
      setDoctorList(response.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
      alert("Failed to fetch doctors");
    }
  };

  const handleChange = (e) => {
    setDoctorData({ ...doctorData, [e.target.name]: e.target.value });
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        // Update existing doctor
        await doctorAPI.update(doctorData.doctorId, doctorData);
        Swal.fire({
          title: 'Doctor updated successfully!',
          icon: 'success',
          confirmButtonText: 'OK'
        });
      } else {
        const response = await doctorAPI.create(doctorData);
        Swal.fire({
          title: 'Doctor added successfully!',
          icon: 'success',
          confirmButtonText: 'OK'
        });
      }
      // Reset form and refresh doctor list
      setDoctorData({
        d_name: "",
        d_gender: "",
        specialization: "",
        email: "",
        d_phone: "",
      });
      setIsEditing(false);
      setEditIndex(null);
      fetchDoctors();
    } catch (error) {
      console.error("Error saving doctor:", error);
      alert(error.response?.data?.error || "Failed to save doctor");
    }
  };

  const handleEdit = (index) => {
    const doctorToEdit = doctorList[index];
    setDoctorData({
      d_name: doctorToEdit.d_name,
      d_gender: doctorToEdit.d_gender,
      specialization: doctorToEdit.specialization,
      email: doctorToEdit.email,
      d_phone: doctorToEdit.d_phone,
      doctorId: doctorToEdit.doctorId,
    });
    setIsEditing(true);
    setEditIndex(index);
  };

  const handleDelete = async (index) => {
    const doctorToDelete = doctorList[index];
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      try {
        await doctorAPI.remove(doctorToDelete.doctorId);
        Swal.fire({
          title: 'Doctor deleted successfully!',
          icon: 'success',
          confirmButtonText: 'OK'
        });
        fetchDoctors();
      } catch (error) {
        console.error("Error deleting doctor:", error);
          Swal.fire({
                      icon: 'error',
                      title: 'Failed to delete doctor',
                      confirmButtonText: 'OK'
                    });
      }
    }
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-4 rounded-lg">
      <div className="bg-white rounded-lg shadow-lg p-8 w-[90%] max-w-xl">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          {isEditing ? "Update Doctor" : "Add Doctor"}
        </h2>
        <form onSubmit={handleAddDoctor}>
          {/* Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              name="d_name"
              value={doctorData.d_name}
              onChange={handleChange}
              required
              className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Gender */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Gender</label>
            <div className="flex items-center gap-4 mt-2">
              {["Male", "Female", "Other"].map((g) => (
                <label key={g} className="flex items-center">
                  <input
                    type="radio"
                    name="d_gender"
                    value={g}
                    checked={doctorData.d_gender === g}
                    onChange={handleChange}
                    className="h-4 w-4 text-blue-500 focus:ring-blue-500"
                    required
                  />
                  <span className="ml-2 text-gray-700">{g}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Specialization */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Specialization</label>
            <input
              type="text"
              name="specialization"
              value={doctorData.specialization}
              onChange={handleChange}
              required
              className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={doctorData.email}
              onChange={handleChange}
              required
              className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Mobile Number */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
            <input
              type="tel"
              name="d_phone"
              value={doctorData.d_phone}
              onChange={handleChange}
              required
              className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-300"
          >
            {isEditing ? "Update Doctor" : "Add Doctor"}
          </button>
        </form>
      </div>
      {/* Doctors List */}
      <div className="w-[90%] max-w-5xl mt-10">
        <h3 className="text-xl font-semibold mb-4 text-white">Doctors List</h3>
        {doctorList.length === 0 ? (
          <p className="text-gray-200">No doctors added yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
              <thead>
                <tr className="bg-gray-100 text-gray-700 text-sm">
                  <th className="py-2 px-4 border">Doctor ID</th>
                  <th className="py-2 px-4 border">Name</th>
                  <th className="py-2 px-4 border">Gender</th>
                  <th className="py-2 px-4 border">Specialization</th>
                  <th className="py-2 px-4 border">Email</th>
                  <th className="py-2 px-4 border">Mobile</th>
                  <th className="py-2 px-4 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctorList.map((doctor, index) => (
                  <tr key={index} className="text-center text-sm">
                    <td className="py-2 px-4 border">{doctor.doctorId}</td>
                    <td className="py-2 px-4 border">{doctor.d_name}</td>
                    <td className="py-2 px-4 border">{doctor.d_gender}</td>
                    <td className="py-2 px-4 border">{doctor.specialization}</td>
                    <td className="py-2 px-4 border">{doctor.email}</td>
                    <td className="py-2 px-4 border">{doctor.d_phone}</td>
                    <td className="py-2 px-4 border space-x-2">
                      <button
                        onClick={() => handleEdit(index)}
                        className="px-3 py-1 text-white bg-yellow-500 rounded hover:bg-yellow-600 transition-all"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="px-3 py-1 text-white bg-red-500 rounded hover:bg-red-600 transition-all"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};

export default Adddoctor;