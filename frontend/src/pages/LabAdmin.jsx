import { useNavigate } from "react-router-dom";

const LabAdmin = () => {
  
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary rounded-lg">
      <div className="bg-white shadow-lg rounded-lg p-8 w-[90%] max-w-md text-center">
        <h2 className="text-3xl font-semibold text-[#344CB7] mb-6">
          Laboratory Management System
        </h2>

        {/* Buttons */}
        <div className="flex flex-col gap-4">
          <button
            onClick={() => navigate("/Lab_Tests")}
            className="px-6 py-3 bg-[#344CB7] text-white rounded-lg hover:bg-[#2a3a99] transition"
          >
            Lab Tests
          </button>

          <button
            onClick={() => navigate("/Lab_RMaker")}
            className="px-6 py-3 bg-[#344CB7] text-white rounded-lg hover:bg-[#2a3a99] transition"
          >
            Lab Report Maker
          </button>

          <button
            onClick={() => navigate("/TestCreationForm")}
            className="px-6 py-3 bg-[#344CB7] text-white rounded-lg hover:bg-[#2a3a99] transition"
          >
            Add Test
          </button>

          <button
            onClick={() => navigate("/TestList")}
            className="px-6 py-3 bg-[#344CB7] text-white rounded-lg hover:bg-[#2a3a99] transition"
          >
            Test List
          </button>

          <button
            onClick={() => navigate("/Labpatients")}
            className="px-6 py-3 bg-[#344CB7] text-white rounded-lg hover:bg-[#2a3a99] transition"
          >
            Patient List
          </button>

         

        </div>
      </div>
    </div>
  );
};

export default LabAdmin;
