import React, { useState } from "react";
import testApi from "../services/test_api1.js";
import Swal from 'sweetalert2';
import { useNavigate } from "react-router-dom";


export default function AddTests() {

  const navigate = useNavigate();

  const [testName, setTestName] = useState("");
  const [group, setGroup] = useState("");
  const [fields, setFields] = useState([
    { key: "", unit: "", rangeType: "numeric", rangeMode: "min-max", min: "", max: "", normalValue: "" },
  ]);

  const handleFieldChange = (index, field, value) => {
    const updated = [...fields];
    updated[index][field] = value;
    setFields(updated);
  };

  const handleAddField = () => {
    setFields([...fields, { key: "", unit: "", rangeType: "numeric",rangeMode: "min-max", min: "", max: "", normalValue: "" }]);
  };

  const handleDeleteField = (index) => {
    const updated = [...fields];
    updated.splice(index, 1);
    setFields(updated);
  };

  const handleSaveTest = async () => {
    if (!testName || fields.some(f => !f.key || !f.unit || !f.rangeType)) {
        Swal.fire({
                title: 'Please fill all required fields.!',
                icon: 'error'
              });
      return;
    }

    const preparedFields = fields.map((f) => {
      const fieldData = {
        key: f.key,
        unit: f.unit,
        rangeType: f.rangeType,
        rangeMode: f.rangeMode,
      };

      if (f.rangeType === "numeric") {
        
        if (f.rangeMode === "min-max") {
          fieldData.min = parseFloat(f.min);
          fieldData.max = parseFloat(f.max);
        } else if (f.rangeMode === "upto") {
          fieldData.max = parseFloat(f.max); // Just "max" for "upto" range
        } else if (f.rangeMode === "from") {
          fieldData.min = parseFloat(f.min); // Just "min" for "from" range
        }

      } else {
        fieldData.normalValue = f.normalValue;
      }

      return fieldData;
    });

    try {
      const res = await testApi.post("/", {
        t_name: testName,
        group,
        fields: preparedFields,
      });
       Swal.fire({
              title: 'Test created successfully!',
              icon: 'success'
            });
      console.log(res.data);

      setTestName("");
      setGroup("");
      setFields([{ key: "", unit: "", rangeType: "numeric",rangeMode: "min-max", min: "", max: "", normalValue: "" }]);
    } catch (error) {
      console.error("Error creating test:", error.response?.data || error.message);
    }
  };

  const handleClose = () => {
    navigate("/LabAdmin");
    setTimeout(() => {
      window.scrollTo(0, 0); // Scroll to the top
    }, 100);
  };


  return (
    <div className="min-h-screen bg-primary text-black flex justify-center items-center p-6 rounded-lg">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow p-6">
        <h1 className="text-3xl font-bold mb-4 text-center">Add Test</h1>

        <input
          type="text"
          placeholder="Test Name"
          value={testName}
          onChange={(e) => setTestName(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded"
        />

        <input
          type="text"
          placeholder="Group (Optional)"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          className="w-full p-3 mb-6 border border-gray-300 rounded"
        />

        <h2 className="text-xl font-semibold mb-4">Fields</h2>

        {fields.map((f, idx) => (
          <div key={idx} className="grid grid-cols-6 gap-3 items-center mb-4">
            <input
              type="text"
              placeholder="Parameter Name"
              value={f.key}
              onChange={(e) => handleFieldChange(idx, "key", e.target.value)}
              className="p-2 border rounded"
            />
            <input
              type="text"
              placeholder="Unit"
              value={f.unit}
              onChange={(e) => handleFieldChange(idx, "unit", e.target.value)}
              className="p-2 border rounded"
            />
            <select
              value={f.rangeType}
              onChange={(e) => handleFieldChange(idx, "rangeType", e.target.value)}
              className="p-2 border rounded"
            >
              <option value="numeric">Numeric</option>
              <option value="boolean">Boolean</option>
            </select>
            {f.rangeType === "numeric" ? (
              <>
                <select
                  value={f.rangeMode}
                  onChange={(e) => handleFieldChange(idx, "rangeMode", e.target.value)}
                  className="p-2 border rounded"
                >
                  <option value="min-max">Min-Max</option>
                  <option value="upto">Upto</option>
                  <option value="from">From</option>
                </select>

                {f.rangeMode === "min-max" && (
                  <>
                    <input
                      type="number"
                      placeholder="Min"
                      value={f.min}
                      onChange={(e) => handleFieldChange(idx, "min", e.target.value)}
                      className="p-2 border rounded"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={f.max}
                      onChange={(e) => handleFieldChange(idx, "max", e.target.value)}
                      className="p-2 border rounded"
                    />
                  </>
                )}

                {f.rangeMode === "upto" && (
                  <input
                    type="number"
                    placeholder="Max (Upto)"
                    value={f.max}
                    onChange={(e) => handleFieldChange(idx, "max", e.target.value)}
                    className="p-2 border rounded"
                  />
                )}

                {f.rangeMode === "from" && (
                  <input
                    type="number"
                    placeholder="Min (From)"
                    value={f.min}
                    onChange={(e) => handleFieldChange(idx, "min", e.target.value)}
                    className="p-2 border rounded"
                  />
                )}
              </>
            ) : (

        
              <select
                value={f.normalValue}
                onChange={(e) => handleFieldChange(idx, "normalValue", e.target.value)}
                className="p-2 border rounded col-span-2"
              >
                <option value="">Select Value</option>
                <option value="Positive">Positive</option>
                <option value="Negative">Negative</option>
                <option value="Nill">Nill</option>
              </select>
            )}

            <button
              onClick={() => handleDeleteField(idx)}
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        ))}

        <button
          onClick={handleAddField}
          className="text-blue-600 mb-6 hover:underline"
        >
          + Add Field
        </button>

        <div className="flex justify-center gap-10">
          <button
            onClick={handleSaveTest}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-green-500"
          >
            Save Test
          </button>
          <button
            onClick={handleClose}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-gray-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
