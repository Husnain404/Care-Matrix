import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import patientApi from "../services/patient_api.js";
import labtestApi from "../services/labtest_api1.js";
import doctorApi from "../services/doctor_api.js";
import testApi from "../services/test_api.js";
import Swal from 'sweetalert2';

const LabReport = () => {
  const navigate = useNavigate();

  // — UI state —
  const initialReportData = {
    labNo: "",
    regNo: "",
    patientId: "",
    patientName: "",
    age: "",
    sex: "",
    doctorId: "",
  }
  const [reportData, setReportData] = useState(initialReportData);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [availableTests, setAvailableTests] = useState([]);
  const [selectedTests, setSelectedTests] = useState([]); 
  const [labTestId, setLabTestId] = useState("");
  const [isEditing, setIsEditing] = useState(false);


  useEffect(() => {
    doctorApi.getAll().then(res => setAvailableDoctors(res.data));
    testApi  .getAll().then(res => setAvailableTests(res.data));
  }, []);

 
  useEffect(() => {
    const regNo = reportData.regNo;
    if (!regNo) return;
    patientApi.getByRegNumber(regNo)
      .then(data => {
        console.log(data);
        let patient = data.data;
        setReportData(r => ({ 
          ...r,
          patientId: patient._id,
          patientName: patient.name,
          age: patient.age,
          sex: patient.gender,
        }));
      })
      .catch(() => {
        setReportData(r => ({
          ...r,
          patientId: "",
          patientName: "",
          age: "",
          sex: "",
        }));
      });
  }, [reportData.regNo]);

  // — Handlers —
  const handleChange = e => {
    setReportData({ ...reportData, [e.target.name]: e.target.value });
  };
  const handleDoctorSelect = e => {
    setReportData({ ...reportData, doctorId: e.target.value });
  };
  const handleTestSelect = e => {
    const testId = e.target.value;
    if (!testId || selectedTests.some(t => t.id === testId)) return;
    const t = availableTests.find(x => x._id === testId);
    setSelectedTests([...selectedTests, { id: testId, t_name: t.t_name }]);
  };
  const handleRemoveTest = id => {
    setSelectedTests(selectedTests.filter(t => t.id !== id));
  };

  const handleNew = () => {
    setReportData({ labNo: "",regNo:    "", patientId:"", patientName:"", age:"", sex:"", doctorId:"" });
    setSelectedTests([]);
    setLabTestId("");
    setIsEditing(false);
  };

  const handleUpdate = () => {
    if (!reportData.labNo) return alert("Enter Lab Number first");
    labtestApi.getByLabNumber(reportData.labNo)
      .then(order => {
        setLabTestId(order._id);
        setReportData({
          labNo:    order.labNumber,
          regNo:    order.patient.registrationNumber,
          patientName: order.patient.name,
          age: order.patient.age,
          sex: order.patient.gender,
          doctorId: order.doctor?._id || "",
        });
        setSelectedTests(order.tests_reports.map(r => ({
          id: r.test._id,
          t_name: r.test.t_name
        })));
        setIsEditing(true);
      })
      .catch(() =>
         Swal.fire({
                        title: 'Lab order not found.!',
                        icon: 'error'
                      })
         );
  };

  const handleSave = async () => {
    
    if (!isEditing) {
      // Create new
      const payload = {
        patientId: reportData.patientId,
        doctorId: reportData.doctorId,
        testIds: selectedTests.map(t => t.id),
      };
      const created = await labtestApi.create(payload);
      setLabTestId(created._id);
      setReportData(r => ({ ...r, labNo: created.labNumber }));
      setIsEditing(true);
      Swal.fire({
                    title: 'Lab order created!',
                    icon: 'success'
                  });
    } else {
      // Update existing: add new tests only
      const payload = {
        testIds: selectedTests.map(t => t.id)
      };
      labtestApi.update(labTestId, payload).then(() => {
        setReportData(initialReportData); 
        setSelectedTests([]);
        setLabTestId("");
        setIsEditing(false);
      });
      Swal.fire({
                    title: 'Lab order updated!',    
                    icon: 'success'
                  });
    }
  };

  const handleClose = () => {
    navigate("/LabAdmin");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-6 rounded-lg">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-4xl">
        <h2 className="text-2xl font-bold text-[#344CB7] text-center mb-4">Lab Test Order</h2>

        {/* Lab Number & Patient Reg No */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label>Lab No.</label>
            <input
              name="labNo"
              value={reportData.labNo || ""}  // Fallback: if undefined, use empty string
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label>Reg No.</label>
            <input
              name="regNo"
              value={reportData.regNo || ""}  // Fixes uncontrolled warning
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
        </div>

        {/* Auto‑filled patient info */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          {["patientName","age","sex"].map(field => (
            <div key={field}>
              <label>{ field === "sex" ? "Gender" : field.charAt(0).toUpperCase()+field.slice(1) }</label>
              <input
                name={field}
                value={reportData[field] || ""}
                readOnly
                className="w-full border p-2 rounded bg-gray-100"
              />
            </div>
          ))}
        </div>

        {/* Doctor Select */}
        <div className="mb-4">
          <label>Select Doctor</label>
          <select
            name="doctorId"
            value={reportData.doctorId || ""}
            onChange={handleDoctorSelect}
            className="w-full border p-2 rounded"
          >
            <option value="">-- choose --</option>
            {availableDoctors.map(d => (
              <option key={d._id} value={d._id}>
                {d.d_name} ({d.specialization})
              </option>
            ))}
          </select>
        </div>

        {/* Test Selection */}
        <div className="mb-4">
          <label>Select Test</label>
          <select onChange={handleTestSelect} className="w-full border p-2 rounded">
            <option value="">-- choose test --</option>
            {availableTests.map(t => (
              <option key={t._id} value={t._id}>{t.t_name}</option>
            ))}
          </select>
        </div>

        {/* Selected Tests */}
        <div className="mb-4">
          <label>Selected Tests</label>
          <ul className="border p-2 rounded bg-gray-50">
            {selectedTests.map(t => (
              <li key={t.id} className="flex justify-between">
                {t.t_name}
                <button onClick={() => handleRemoveTest(t.id)} className="text-red-500">Remove</button>
              </li>
            ))}
            {selectedTests.length === 0 && <li className="text-gray-500">None</li>}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex justify-between">
          <button onClick={handleNew} className="bg-red-600 text-white px-4 py-2 rounded">New</button>
          <button onClick={handleUpdate} className="bg-yellow-500 text-white px-4 py-2 rounded">Load Order</button>
          <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded">
            {isEditing ? "Update Order" : "Create Order"}
          </button>
          <button onClick={handleClose} className="bg-gray-700 text-white px-4 py-2 rounded">Close</button>
        </div>
      </div>
    </div>
  );
};

export default LabReport;
