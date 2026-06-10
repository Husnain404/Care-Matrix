import React, { useState } from 'react';

const LabPage = () => {
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'error' or 'success'

  // Dummy list of lab tests
  const labTests = [
    'Complete Blood Count (CBC)',
    'Lipid Profile',
    'Liver Function Test',
    'Kidney Function Test',
    'Thyroid Profile',
    'Blood Sugar',
    'Urine Analysis',
  ];

  const handleCheckReport = () => {
    // Assume valid registration number format is exactly 5 digits
    const regex = /^\d{5}$/;
    if (!regex.test(registrationNumber)) {
      setMessage("Incorrect registration");
      setMessageType("error");
      return;
    }

    // Dummy database check: Only registration number "12345" has a report.
    if (registrationNumber === '12345') {
      setMessage("Report found! (Display report details here)");
      setMessageType("success");
    } else {
      setMessage("Your report not uploaded.");
      setMessageType("error");
    }
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center py-10 rounded-lg ">
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-4xl font-bold text-white">Diagnostic Center</h1>
      </header>

      {/* Main Content */}
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-8">
        {/* Lab Tests List */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 mb-4">Available Lab Tests</h2>
          <ul className="list-disc list-inside space-y-2 text-blue-600">
            {labTests.map((test, index) => (
              <li
                key={index}
                className="cursor-pointer hover:text-blue-800 hover:underline"
              >
                {test}
              </li>
            ))}
          </ul>
        </section>

        {/* Report Checking Section */}
        <section className="border-t border-blue-200 pt-8">
          <h2 className="text-2xl font-semibold text-blue-700 mb-4">Check Your Reports</h2>
          <div className="flex flex-col sm:flex-row items-center">
            <input
              type="text"
              placeholder="Enter Registration Number"
              value={registrationNumber}
              onChange={(e) => setRegistrationNumber(e.target.value)}
              className="w-full sm:flex-1 border border-blue-300 rounded p-3 mb-4 sm:mb-0 sm:mr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleCheckReport}
              className="bg-blue-600 text-white font-semibold rounded p-3 hover:bg-blue-700 transition-colors"
            >
              Check Report
            </button>
          </div>
          {message && (
            <p className={`mt-4 text-lg ${messageType === "error" ? "text-red-600" : "text-green-600"}`}>
              {message}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

export default LabPage;
