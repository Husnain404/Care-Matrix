import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Labpatients() {
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [labTests, setLabTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [sortField, setSortField] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState(-1);

  // Date filter states
  const [dateFilterType, setDateFilterType] = useState('none'); 
  const [singleDate, setSingleDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const API_BASE_URL = "http://localhost:3000/api/labtests";

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(inputValue);
      setCurrentPage(1);
    }, 500);
    
    return () => clearTimeout(handler);
  }, [inputValue]);

  // Main data fetching effect
  useEffect(() => {
    const fetchLabTests = async () => {
      try {
        setLoading(true);
        
        // Build query parameters
        const params = new URLSearchParams();
        params.append('page', currentPage);
        params.append('limit', itemsPerPage);
        params.append('sortField', sortField);
        params.append('sortOrder', sortOrder);
        
        if (searchTerm) params.append('search', searchTerm);
        
        // Handle date filters based on selected type
        if (dateFilterType === 'single' && singleDate) {
          params.append('date', singleDate);
        } else if (dateFilterType === 'range') {
          if (startDate) params.append('startDate', startDate);
          if (endDate) params.append('endDate', endDate);
        }

        const response = await axios.get(`${API_BASE_URL}?${params.toString()}`);
        
        setLabTests(response.data.data);
        setTotalPages(response.data.totalPages);
        setTotalRecords(response.data.totalRecords);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch lab tests");
      } finally {
        setLoading(false);
      }
    };

    fetchLabTests();
  }, [currentPage, itemsPerPage, searchTerm, sortField, sortOrder, 
      dateFilterType, singleDate, startDate, endDate]);

  // Handle sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 1 ? -1 : 1);
    } else {
      setSortField(field);
      setSortOrder(-1);
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  // Refresh handler
  const handleRefresh = () => {
    setInputValue("");
    setSearchTerm("");
    setDateFilterType('none');
    setSingleDate("");
    setStartDate("");
    setEndDate("");
    setCurrentPage(1);
    setItemsPerPage(10);
    setSortField('createdAt');
    setSortOrder(-1);
  };

  // Toggle between date filter types
  const toggleDateFilterType = (type) => {
    setDateFilterType(type);
    setSingleDate("");
    setStartDate("");
    setEndDate("");
  };

  // Pagination controls component
  const PaginationControls = () => (
    <div className="flex justify-between items-center mt-4 text-sm">
      <div className="flex items-center gap-2">
        <span>Show:</span>
        <select
          value={itemsPerPage}
          onChange={(e) => setItemsPerPage(Number(e.target.value))}
          className="border p-1 rounded text-sm"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
        <span>of {totalRecords} records</span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-300 text-sm"
        >
          Previous
        </button>
        
        <span className="text-sm">Page {currentPage} of {totalPages}</span>
        
        <button
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-300 text-sm"
        >
          Next
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-primary text-blue-900 p-4 flex justify-center items-center rounded-lg">
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-xl font-bold mb-4 text-center">Lab Patients List</h1>

        <div className="bg-primary p-4 rounded-lg shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            {/* Search by registration/name */}
            <div>
              <label className="block text-white text-xs font-medium mb-1">
                Search by registration or name
              </label>
              <input
                type="text"
                placeholder="Enter registration number or name"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full p-2 text-sm border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            {/* Date Filter Type Selector */}
            <div>
              <label className="block text-white text-xs font-medium mb-1">
                Date Filter Type
              </label>
              <select
                value={dateFilterType}
                onChange={(e) => toggleDateFilterType(e.target.value)}
                className="w-full p-2 text-sm border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="none">No Date Filter</option>
                <option value="single">Single Date</option>
                <option value="range">Date Range</option>
              </select>
            </div>
            
            {/* Dynamic Date Filter Input */}
            <div>
              {dateFilterType === 'single' && (
                <>
                  <label className="block text-white text-xs font-medium mb-1">
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={singleDate}
                    onChange={(e) => setSingleDate(e.target.value)}
                    className="w-full p-2 text-sm border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </>
              )}
              
              {dateFilterType === 'range' && (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-white text-xs font-medium mb-1">
                      From Date
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full p-2 text-sm border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-white text-xs font-medium mb-1">
                      To Date
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full p-2 text-sm border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleRefresh}
              className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md transition duration-200 text-sm"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-6">
            <div className="inline-block animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-500"></div>
            <p className="mt-2 text-sm">Loading lab tests...</p>
          </div>
        )}

        {/* Error Message */}
        {error && !loading && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 mb-3 rounded text-sm">
            <p>{error}</p>
          </div>
        )}

        {/* Results Section */}
        {!loading && (
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-semibold">Lab Tests</h2>
              {!searchTerm && (
                <span className="text-xs text-gray-600">
                  Showing {(currentPage - 1) * itemsPerPage + 1} - 
                  {Math.min(currentPage * itemsPerPage, totalRecords)} of {totalRecords}
                </span>
              )}
            </div>

            {/* Test Results Table */}
            {labTests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white text-sm">
                  <thead>
                    <tr className="bg-primary text-white">
                      <th className="py-2 px-3 text-left cursor-pointer">
                        Reg No 
                      </th>
                      <th className="py-2 px-3 text-left cursor-pointer">
                        Lab No 
                      </th>
                      <th className="py-2 px-3 text-left cursor-pointer">
                        Patient Name 
                      </th>
                      <th className="py-2 px-3 text-left cursor-pointer">
                        Doctor Name 
                      </th>
                      <th className="py-2 px-3 text-left">Tests</th>
                      <th 
                        className="py-2 px-3 text-left cursor-pointer"
                        onClick={() => handleSort('createdAt')}
                      >
                        Created At {sortField === 'createdAt' && (
                          sortOrder === 1 ? '↑' : '↓'
                        )}
                      </th>
                      <th className="py-2 px-3 text-left cursor-pointer">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {labTests.map((test, index) => (
                      <tr key={index} className="border-b border-blue-200">
                        <td className="py-2 px-3">{test.patient?.registrationNumber || "N/A"}</td>
                        <td className="py-2 px-3">{test.labNumber || "N/A"}</td>
                        <td className="py-2 px-3">
                          {test.patient?.name || "N/A"}
                        </td>
                        <td className="py-2 px-3">
                          {test.doctor?.d_name || "N/A"}
                        </td>
                        <td className="py-2 px-3">
                          {test.tests_reports?.length > 0 ? (
                            <div className="flex flex-wrap gap-1">
                              {test.tests_reports.map((report, i) => (
                                <span key={i} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                  {report.test?.t_name || `Test ${i+1}`}
                                </span>
                              ))}
                            </div>
                          ) : "N/A"}
                        </td>
                        <td className="py-2 px-3">{formatDate(test.createdAt)}</td>
                        <td className="py-2 px-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            test.status === "Completed" 
                              ? "bg-green-100 text-green-800" 
                              : "bg-yellow-100 text-yellow-800"
                          }`}>
                            {test.status || "N/A"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              !error && (
                <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-3 rounded text-sm">
                  <p>No lab tests found</p>
                </div>
              )
            )}

            {/* Pagination Controls */}
            {!searchTerm && labTests.length > 0 && (
              <PaginationControls />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
