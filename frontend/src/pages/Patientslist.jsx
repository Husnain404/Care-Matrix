import React, { useState, useEffect } from "react";
import { debounce } from 'lodash'; 
const PatientList = () => {
  const [searchTerm, setSearchTerm] = useState(""); // Search term for filtering patients
  const [patients, setPatients] = useState([]); // Array to hold patient data
  const [currentPage, setCurrentPage] = useState(1); // Current page for pagination
  const [totalPages, setTotalPages] = useState(1); // Total pages for pagination
  const [sortField, setSortField] = useState('createdAt');  // Default sort field
  const [sortOrder, setSortOrder] = useState(-1);// Default sort order (1 for ascending, -1 for descending)
  const [loading, setLoading] = useState(false); // Loading state for API call
  const [totalPatients, setTotalPatients] = useState(0); // Total number of patients
  const limit = 15; // Number of items per page

  // Debounced search function
  const debouncedSearch = debounce((value) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page when searching
  }, 500);

  // Fetch patients function
  const fetchPatients = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        // Add your backend URL here
        `http://localhost:3000/api/patients?page=${currentPage}&limit=${limit}&search=${searchTerm}&sortField=${sortField}&sortOrder=${sortOrder}`
      );
      
      // Add error handling for non-200 responses
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("API Response:", data); // Add this for debugging
      
      if (data.success) {
        setPatients(data.data); // Set patients data
        setTotalPages(data.pagination.totalPages); // Optional: Set total pages
        setTotalPatients(data.pagination.totalPatients); // Optional: Set total patients 
      }
    } catch (error) {
      console.error("Error fetching patients:", error);
      // Add error state handling here
    } finally {
      setLoading(false);
    }
  };
  // Fetch patients when any parameter changes
  useEffect(() => {
    fetchPatients();
  }, [currentPage, searchTerm, sortField, sortOrder]);

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 1 ? -1 : 1);
    } else {
      setSortField(field);
      setSortOrder(-1);
    }
  };

  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="animate-pulse space-y-4">
      {[...Array(limit)].map((_, i) => (
        <div key={i} className="h-16 bg-gray-200 rounded-xl mb-2"></div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-primary text-blue-900 p-6 rounded-lg">
      <h1 className="text-3xl font-bold mb-6 text-center text-white">Patients List</h1>
        {/* Add Total Patients Display */}
        <div className="mb-4 text-center">
        <span className="bg-blue-200 text-blue-900 px-4 py-2 rounded-full">
          Total Registered Patients: {totalPatients}
        </span>
      </div>
      {/* Search and Refresh Section */}
      <div className="mb-8 flex gap-4">
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-2 text-white">Search by Registration Number</h2>
          <input
            type="text"
            placeholder="Enter registration number"
            className="w-full p-3 border border-blue-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => debouncedSearch(e.target.value)}
          />
        </div>
        <button
          onClick={fetchPatients}
          className="mt-6 bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600"
        >
          Refresh
        </button>
      </div>

      {/* Table Header with Sorting */}
      <div className="hidden md:grid grid-cols-5 font-semibold bg-blue-300 p-3 rounded-t-xl">
        <div className="cursor-pointer" onClick={() => handleSort('registrationNumber')}>
          Reg No {sortField === 'registrationNumber' && (sortOrder === 1 ? '↑' : '↓')}
        </div>
        <div className="cursor-pointer" onClick={() => handleSort('name')}>
          Name {sortField === 'name' && (sortOrder === 1 ? '↑' : '↓')}
        </div>
        <div className="cursor-pointer" onClick={() => handleSort('gender')}>
          Gender {sortField === 'gender' && (sortOrder === 1 ? '↑' : '↓')}
        </div>
        <div>Contact</div>
        <div>Address</div>
      </div>

      {/* Loading State */}
      {loading ? (
        <LoadingSkeleton />
      ) : (
        <>
          {/* Patients List */}
          {patients.map((patient) => (
            <div
              key={patient._id}
              className="grid grid-cols-1 md:grid-cols-5 gap-2 border-b border-blue-200 p-4 bg-white rounded-xl mb-2 shadow-sm"
            >
              <div><span className="md:hidden font-semibold">Reg No: </span>{patient.registrationNumber}</div>
              <div><span className="md:hidden font-semibold">Name: </span>{patient.name}</div>
              <div><span className="md:hidden font-semibold">Gender: </span>{patient.gender}</div>
              <div><span className="md:hidden font-semibold">Contact: </span>{patient.contact}</div>
              <div><span className="md:hidden font-semibold">Address: </span>{patient.address || 'N/A'}</div>
            </div>
          ))}

          {/* Pagination Controls */}
          <div className="flex justify-center mt-6 gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="self-center text-white">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default PatientList;