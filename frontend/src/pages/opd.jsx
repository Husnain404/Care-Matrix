import React from "react";
import { useNavigate } from "react-router-dom";

const OPD = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary rounded-lg">
      <div className="bg-white shadow-lg rounded-lg p-8 w-[90%] max-w-md text-center">
        <h2 className="text-3xl font-semibold text-[#344CB7] mb-6">
          OPD Management System
        </h2>

        {/* Buttons */}
        <div className="flex flex-col gap-4">
          <button
           onClick={() => navigate("/Registeropd")}
            className="px-6 py-3 bg-[#344CB7] text-white rounded-lg hover:bg-[#2a3a99] transition"
          >
           OPD
          </button>
          <button
            onClick={() => navigate("/Adddoctor")}
            className="px-6 py-3 bg-[#344CB7] text-white rounded-lg hover:bg-[#2a3a99] transition"
          >
            Add Doctor
          </button>
          <button
             onClick={() => navigate("/Patientslist")}
            className="px-6 py-3 bg-[#344CB7] text-white rounded-lg hover:bg-[#2a3a99] transition"
          >
            Patients List
          </button>
          <button
            onClick={() => navigate("/OPDList")}
            className="px-6 py-3 bg-[#344CB7] text-white rounded-lg hover:bg-[#2a3a99] transition"
          >
            OPD List
          </button>
        
        </div>
      </div>
    </div>
  );
};

export default OPD;