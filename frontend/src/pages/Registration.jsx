import React, { useState } from "react";
import fingerprint from "../assets/fingerprint.svg";
import patientApi from "../services/patient_api1.js";
import Swal from 'sweetalert2';
import { launchBiomini } from "../services/home_api.js";


const Registration = () => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [userData, setUserData] = useState({
    _id: "",
    name: "",
    age: "",
    gender: "",
    contact: "",
    registrationNumber: "",
    address: "",
  });


  const handleBiominiAppLaunch = async () => {
    try {
      launchBiomini().then((response) => {
        if (response.status === 200) {
          Swal.fire({
            title: 'Biomini App Launched!',
            text: response.message,
            icon: 'success',
            confirmButtonText: 'OK'
          });
        }
      }).catch((error) => {
        Swal.fire({
          title: 'Error',
          text: `Failed to launch Biomini app: ${error.message}`,
          icon: 'error',
          confirmButtonText: 'OK'
        });
      });
    } catch (err) {
      alert("Failed to launch app: " + err.message);
    }
  };

  // Function to handle registration
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await patientApi.post('/', {
        name: userData.name,
        age: userData.age,
        gender: userData.gender,
        contact: userData.contact,
        address: userData.address,
      });
      Swal.fire({
        title: 'Registration Successful!',
        html: `Your Registration Number: <strong style="font-size: 1.5rem">${response.data.data.registrationNumber}</strong>`,
        icon: 'success'
      });
      resetForm();
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Registration Failed',
        html: `Registration failed: <strong>${error.response?.data?.message || error.message}</strong>`,
        confirmButtonText: 'OK'
      });

    }
  };

  // Function to fetch existing user data
  const handleExistingUser = async () => {
    try {
      if (!registrationNumber) {
        Swal.fire({
          title: 'Please enter a registration number!',
          icon: 'warning'
        });
        return;
      }

      const response = await patientApi.get(`/reg/${registrationNumber}`);
      const patientData = response.data;

      setUserData({
        _id: patientData._id,
        name: patientData.name,
        age: patientData.age,
        gender: patientData.gender,
        contact: patientData.contact,
        address: patientData.address,
        registrationNumber: patientData.registrationNumber
      });

      setIsUpdating(true);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Patient Not Found',
        text: `Patient not found: ${error.response?.data?.message || error.message}`,
        confirmButtonText: 'OK'
      });
      //alert("Patient not found: " + (error.response?.data?.message || error.message));
    }
  };



  // Function to update user data
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await patientApi.put(`/${userData._id}`, {
        name: userData.name,
        age: userData.age,
        gender: userData.gender,
        contact: userData.contact,
        address: userData.address,
      });

      Swal.fire({
        title: '<strong>Profile Updated!</strong>',
        html: '<div style="font-size: 1.5rem; margin: 20px 0">Changes saved successfully</div>',
        icon: 'success',
        confirmButtonText: 'OK',
        customClass: {
          popup: 'custom-swal-popup',
          title: 'custom-swal-title'
        }
      });
      resetForm();
    } catch (error) {
      alert(`Update failed: ${error.response?.data?.message || error.message}`);
    }
  };

  // Function to reset form to new registration mode
  const resetForm = () => {
    setUserData({
      _id: "",
      name: "",
      age: "",
      gender: "",
      contact: "",
      registrationNumber: "",
      address: "",
    });
    setRegistrationNumber("");
    setIsUpdating(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-primary p-4 rounded-lg">
      <div className="bg-white rounded-lg shadow-lg p-8 w-[90%] max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            {isUpdating ? "Update Profile" : "Register"}
          </h1>
          <p className="text-sm text-gray-500">
            {isUpdating ? "Edit your details and save the updates" : "Complete your profile to get started"}
          </p>
        </div>

        {/* Registration / Update Form */}
        <form onSubmit={isUpdating ? handleUpdate : handleRegister}>
          {/* Full Name */}
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 text-sm font-medium">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              value={userData.name}
              onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              placeholder="Enter full name"
              className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Age */}
          <div className="mb-4">
            <label htmlFor="age" className="block text-gray-700 text-sm font-medium">
              Age
            </label>
            <input
              type="number"
              id="age"
              value={userData.age}
              onChange={(e) => setUserData({ ...userData, age: e.target.value })}
              placeholder="Enter your age"
              className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Gender */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium">Gender</label>
            <div className="flex items-center gap-4 mt-2">
              {["Male", "Female", "Other"].map((g) => (
                <label key={g} className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={userData.gender === g}
                    onChange={(e) => setUserData({ ...userData, gender: e.target.value })}
                    className="h-4 w-4 text-blue-500 focus:ring-blue-500"
                    required
                  />
                  <span className="ml-2 text-gray-700">{g}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Mobile Number */}
          <div className="mb-4">
            <label htmlFor="contact" className="block text-gray-700 text-sm font-medium">
              Mobile Number
            </label>
            <input
              type="tel"
              id="contact"
              value={userData.contact}
              onChange={(e) => setUserData({ ...userData, contact: e.target.value })}
              placeholder="Enter mobile number"
              className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Address */}
          <div className="mb-4">
            <label htmlFor="address" className="block text-gray-700 text-sm font-medium">
              Address
            </label>
            <input
              type="text"
              id="address"
              value={userData.address}
              onChange={(e) => setUserData({ ...userData, address: e.target.value })}
              placeholder="Enter your address"
              className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Biometric Registration */}
          {!isUpdating && (
            <div className="mb-6">
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300"
                onClick={handleBiominiAppLaunch}
              >
                <span className="font-medium">Register Biometric</span>
                <div className="flex items-center justify-center h-10 w-10 bg-white rounded-md shadow-sm">
                  <img src={fingerprint} alt="Biometric Icon" className="h-5 w-5" />
                </div>
              </button>
            </div>
          )}

          {/* Submit Button */}

          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-300"
          >
            {isUpdating ? "Update Profile" : "Register"}
          </button>
        </form>

        {/* Existing User Section (Now at the Bottom) */}
        {!isUpdating && (
          <div className="mt-6">
            <label htmlFor="registrationNumber" className="block text-gray-700 text-sm font-medium">
              Already Registered? Enter Registration Number
            </label>
            <div className="flex mt-2">
              <input
                type="text"
                id="registrationNumber"
                value={registrationNumber}
                onChange={(e) => setRegistrationNumber(e.target.value)}
                placeholder="Enter Registration No"
                className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleExistingUser}
                className="px-5 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600 transition-all duration-300 flex items-center gap-2"
              >
                Go to Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Registration;