import React, { useState, useEffect } from "react";
import axios from "axios";
import { format } from "date-fns";

const OPDList = () => {
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [opdVisits, setOpdVisits] = useState([]);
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

  const API_BASE_URL = "http://localhost:3000/api/opds";

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(inputValue);
      setCurrentPage(1);
    }, 500);
    
    return () => clearTimeout(handler);
  }, [inputValue]);

  // Main data fetching effect
  useEffect(() => {
    const fetchOPDVisits = async () => {
      try {
        setLoading(true);
        
        // Build query parameters
        const params = new URLSearchParams();
        params.append('page', currentPage);
        params.append('limit', itemsPerPage);
        params.append('sortField', sortField);
        params.append('sortOrder', sortOrder);
        
        if (searchTerm) params.append('search', searchTerm);
        
        // Handle date filters
        if (dateFilterType === 'single' && singleDate) {
          params.append('date', singleDate);
        } else if (dateFilterType === 'range') {
          if (startDate) params.append('startDate', startDate);
          if (endDate) params.append('endDate', endDate);
        }

        const response = await axios.get(`${API_BASE_URL}?${params.toString()}`);
        
        setOpdVisits(response.data.data);
        setTotalPages(response.data.totalPages);
        setTotalRecords(response.data.totalRecords);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch OPD visits");
      } finally {
        setLoading(false);
      }
    };

    fetchOPDVisits();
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
    return format(date, "dd/MM/yyyy hh:mm a");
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
        <span className="text-blue-900">Show:</span>
        <select
          value={itemsPerPage}
          onChange={(e) => setItemsPerPage(Number(e.target.value))}
          className="border border-blue-300 text-blue-900 p-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
        <span className="text-blue-900">of {totalRecords} records</span>
      </div>

      <div className="flex gap-2 items-center">
        <button
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400 text-sm"
        >
          Previous
        </button>
        
        <span className="text-blue-900 text-sm">Page {currentPage} of {totalPages}</span>
        
        <button
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400 text-sm"
        >
          Next
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-primary text-blue-900 p-4 flex justify-center items-center rounded-lg">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-xl font-bold mb-4 text-center text-blue-900">OPD Visits</h1>

        {/* Filter Section */}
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
                    Visit Date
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
            <p className="mt-2 text-blue-900 text-sm">Loading OPD visits...</p>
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
              <h2 className="text-lg font-semibold text-blue-900">OPD Visits</h2>
              <span className="text-xs text-blue-900">
                Showing {(currentPage - 1) * itemsPerPage + 1} - 
                {Math.min(currentPage * itemsPerPage, totalRecords)} of {totalRecords}
              </span>
            </div>

            {/* OPD Visits Table */}
            {opdVisits.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white text-sm">
                  <thead>
                    <tr className="bg-primary text-white">
                      <th 
                        className="py-2 px-3 text-left cursor-pointer rounded-tl-lg"
                        onClick={() => handleSort('counter')}
                      >
                        # {sortField === 'counter' && (
                          sortOrder === 1 ? '↑' : '↓'
                        )}
                      </th>
                      <th className="py-2 px-3 text-left">
                        Patient
                      </th>
                      <th 
                        className="py-2 px-3 text-left cursor-pointer"
                        onClick={() => handleSort('patient.registrationNumber')}
                      >
                        Reg. No. {sortField === 'patient.registrationNumber' && (
                          sortOrder === 1 ? '↑' : '↓'
                        )}
                      </th>
                      <th className="py-2 px-3 text-left">
                        Doctor
                      </th>
                      <th 
                        className="py-2 px-3 text-left cursor-pointer"
                        onClick={() => handleSort('visitDate')}
                      >
                        Visit Date {sortField === 'visitDate' && (
                          sortOrder === 1 ? '↑' : '↓'
                        )}
                      </th>
                      <th className="py-2 px-3 text-left rounded-tr-lg">
                        Remarks
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {opdVisits.map((visit) => (
                      <tr key={visit._id} className="border-b border-blue-200 hover:bg-blue-50">
                        <td className="py-2 px-3">{visit.counter}</td>
                        <td className="py-2 px-3">
                          {visit.patient?.name || "N/A"}
                        </td>
                        <td className="py-2 px-3">
                          {visit.patient?.registrationNumber || "N/A"}
                        </td>
                        <td className="py-2 px-3">
                          {visit.doctor?.d_name || "N/A"} 
                          {visit.doctor?.specialization && ` (${visit.doctor.specialization})`}
                        </td>
                        <td className="py-2 px-3">
                          {formatDate(visit.visitDate)}
                        </td>
                        <td className="py-2 px-3 max-w-xs truncate">
                          {visit.remarks || "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              !error && (
                <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-3 rounded text-sm">
                  <p>No OPD visits found</p>
                </div>
              )
            )}

            {/* Pagination Controls - Always shown when there are records */}
            {totalRecords > 0 && (
              <PaginationControls />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OPDList;
