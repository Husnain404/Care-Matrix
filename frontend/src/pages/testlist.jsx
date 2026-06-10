import React, { useEffect, useState } from "react";
import testApi from "../services/test_api1.js";

export default function TestList() {
  const [tests, setTests] = useState([]);

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await testApi.get("/");
        setTests(res.data);
      } catch (error) {
        console.error("Error fetching tests:", error.response?.data || error.message);
      }
    };

    fetchTests();
  }, []);

  const handleClose = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.close();
    }
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center rounded-lg py-10">
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-4xl font-bold text-white">Care Diagnostic Center</h1>
      </header>

      {/* Card Content */}
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4 text-center">
          Available Lab Tests
        </h2>

        {tests.length === 0 ? (
          <p className="text-center text-gray-500">No tests found.</p>
        ) : (
          <ul className="list-disc list-inside space-y-2 text-blue-600">
            {tests.map((test, index) => (
              <li
                key={index}
                className="cursor-pointer hover:text-blue-800 hover:underline"
              >
                {test.t_name}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-8">
        <button
          onClick={handleClose}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg shadow transition"
        >       
          Close
        </button>
      </div>
    </div>
  );
}
