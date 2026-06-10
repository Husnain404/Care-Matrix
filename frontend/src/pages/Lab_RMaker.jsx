import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import labtestApi from "../services/labtest_api1.js";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Swal from 'sweetalert2';
import carematrixlogo from "../assets/carematrixlogo.png";


const LabReport = () => {
  const navigate = useNavigate();
  const generateTestRows = () => {
    return Array.from({ length: 100 }, () => ({
      testName: "",
      result: "",
      units: "",
    }));
  };


  const [reportData, setReportData] = useState({
    labNo: "",
    patientName: "",
    age: "",
    sex: "",
    regNo: "",
    referredBy: "",
    tests: generateTestRows(),
  });

  const [isEditing, setIsEditing] = useState(false);

  // Handle Input Change
  const handleChange = (e, index = null, field = null) => {
    if (index !== null) {
      const updatedTests = [...reportData.tests];
      updatedTests[index][field] = e.target.value;
      setReportData({ ...reportData, tests: updatedTests });
    } else {
      setReportData({ ...reportData, [e.target.name]: e.target.value });
    }
  };
  const handleFieldChange = (e, testIndex, fieldId, value) => {
    const updated = { ...reportData };
    const test = updated.tests[testIndex];
    if (!test) return;

    if (!test.results) test.results = [];

    const existingResultIndex = test.results.findIndex(
      (res) => res.fieldId === fieldId
    );

    if (existingResultIndex !== -1) {
      test.results[existingResultIndex].value = value;
    } else {
      test.results.push({ fieldId, value });
    }

    setReportData(updated);
  };



  const handleSave = async () => {
    try {
      const results = {};

      reportData.tests.forEach((test) => {
        const testId = test.testId;
        results[testId] = {};

        test.results.forEach((res) => {
          results[testId][res.fieldId] = res.value;
        });
      });

      console.log("Results to save:", results);
      await labtestApi.updateTestResults(reportData.labNo, results);
      Swal.fire({
        title: 'Report Saved Successfully!',
        icon: 'success'
      });
      setIsEditing(false);
    } catch (err) {
      console.error("Error saving results:", err);
      Swal.fire({
        title: 'Failed to save results.!',
        icon: 'error'
      });
    }
  };




  const handleClose = () => {
    navigate("/LabAdmin");
    setTimeout(() => {
      window.scrollTo(0, 0); // Scroll to the top
    }, 100);
  };

  const loaddata = async () => {
    try {
      console.log("Loading data for lab number:", reportData.labNo);
      const response = await labtestApi.getByLabNumber(reportData.labNo);
      console.log("Lab Test Data:", response);
      const labTest = response;
      const tests = labTest.tests_reports.map((report) => ({
        testName: report.test.t_name,
        fields: report.test.fields,
        testId: report.test._id,
        results: report.results,
      }));
      console.log("Tests:", tests);
      setReportData({
        labNo: labTest.labNumber,
        patientName: labTest.patient.name,
        age: labTest.patient.age,
        sex: labTest.patient.gender,
        referredBy: labTest.doctor.d_name,
        regNo: labTest.patient.registrationNumber,
        tests: tests
      });

    } catch (error) {
      console.error("Error loading lab test data:", error);
      Swal.fire({
        title: 'Failed to load lab test data. Please check the Lab No.!',
        icon: 'error'
      });
    }
  };


  const handleDownloadPDF = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4"
    });

    // Add logo
    doc.addImage(carematrixlogo, 'JPEG', 10, 10, 50, 15);

    // Title
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("PATIENT TEST REPORT", 105, 20, { align: "center" });

    // Patient Details
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");

    const patientDetails = [
      { label: "Lab No", value: reportData.labNo },
      { label: "Patient Name", value: reportData.patientName },
      { label: "Age/Gender", value: `${reportData.age} / ${reportData.sex}` },
      { label: "Reg No", value: reportData.regNo },
      { label: "Referred By", value: reportData.referredBy },
      { label: "Report Date", value: new Date().toLocaleString() }
    ];

    let currentY = 35;

    // Two columns for patient details
    const col1X = 14;
    const col2X = 80;
    const lineHeight = 8;

    patientDetails.forEach((detail, index) => {
      const yPos = currentY + (index * lineHeight);
      if (index % 2 === 0) {
        doc.text(`${detail.label}: ${detail.value}`, col1X, yPos);
      } else {
        doc.text(`${detail.label}: ${detail.value}`, col2X, yPos - lineHeight);
      }
    });

    currentY += (patientDetails.length / 1.5) * lineHeight + 10;

    // Calculate remaining space on page
    const pageHeight = doc.internal.pageSize.height;
    const minSpaceRequired = 30; // Minimum space needed for a test header and at least one row

    // Loop over each test
    reportData.tests.forEach((test) => {
      // Check if we need a new page
      if (currentY + minSpaceRequired > pageHeight - 20) { // 20mm buffer for footer
        doc.addPage();
        currentY = 20; // Reset Y position for new page
      }

      // Test name header
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text(`Test: ${test.testName}`, 14, currentY);

      // Prepare table data
      const tableBody = test.fields.map((field) => {
        const resultValue =
          test.results.find((r) => r.fieldId === field._id.toString())?.value || "";

        const normalValue =
          field.rangeType === "boolean"
            ? field.normalValue || ""
            : field.rangeMode === "min-max"
              ? `${field.min ?? ""} - ${field.max ?? ""}`
              : field.rangeMode === "from"
                ? `From ${field.min ?? ""}`
                : field.rangeMode === "upto"
                  ? `Up to ${field.max ?? ""}`
                  : "";

        return [field.key, resultValue, normalValue, field.unit];
      });

      // Add table with page break handling
      autoTable(doc, {
        head: [["Parameter", "Result", "Reference Range", "Unit"]],
        body: tableBody,
        startY: currentY + 5,
        margin: { left: 14 },
        styles: {
          fontSize: 10,
          cellPadding: 3,
          overflow: "linebreak"
        },
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: "bold"
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        columnStyles: {
          0: { cellWidth: "auto", fontStyle: "bold" },
          1: { cellWidth: "auto" },
          2: { cellWidth: "auto" },
          3: { cellWidth: "auto" }
        },
        theme: "grid",
        didDrawPage: function (data) {
          // Footer with page number
          doc.setFontSize(10);
          doc.setFont("helvetica", "normal");

          const pageCount = doc.internal.getNumberOfPages();
          const str = "Page " + doc.internal.getCurrentPageInfo().pageNumber;

          if (pageCount > 1) {
            doc.text(str, data.settings.margin.left, doc.internal.pageSize.height - 10);
          }

          doc.text(
            "This is a computer generated report. No signature required.",
            105,
            doc.internal.pageSize.height - 10,
            { align: "center" }
          );
        }
      });

      currentY = doc.lastAutoTable.finalY + 15; // Extra space between tests
    });

    // Add footer to last page if it's the only page
    if (doc.internal.getNumberOfPages() === 1) {
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(
        "This is a computer generated report. No signature required.",
        105,
        doc.internal.pageSize.height - 10,
        { align: "center" }
      );
    }

    // Generate PDF
    const fileName = `TestReport_${reportData.labNo}_${reportData.patientName.replace(/\s+/g, '_')}.pdf`;

    const pdfBlob = doc.output("blob");
    const pdfUrl = URL.createObjectURL(pdfBlob);
    const printWindow = window.open(pdfUrl);
    if (printWindow) {
      printWindow.onload = function () {
        printWindow.focus();
        printWindow.print();
      };
    }
  };
  
 

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-6 rounded-lg">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-4xl">


        {/* Input Fields Section */}
        <div className="bg-white rounded-2xl shadow-md p-6 max-w-4xl mx-auto mt-4 border">
          <h2 className="text-2xl font-bold text-center text-blue-800 mb-6">Lab Report Maker</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">Lab. No.</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  name="labNo"
                  value={reportData.labNo}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400"
                />
                <button
                  onClick={loaddata}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                >
                  Load
                </button>
              </div>

              <label className="text-sm font-semibold text-gray-700 block mt-4 mb-1">Patient Name</label>
              <input
                type="text"
                name="patientName"
                value={reportData.patientName}
                disabled
                className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
              />

              <label className="text-sm font-semibold text-gray-700 block mt-4 mb-1">Age</label>
              <input
                type="number"
                name="age"
                value={reportData.age}
                disabled
                className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
              />
            </div>

            {/* Right Column */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">Reg No.</label>
              <input
                type="text"
                name="regNo"
                value={reportData.regNo}
                disabled
                className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
              />

              <label className="text-sm font-semibold text-gray-700 block mt-4 mb-1">Sex</label>
              <input
                name="sex"
                value={reportData.sex}
                disabled
                className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
              />

              <label className="text-sm font-semibold text-gray-700 block mt-4 mb-1">Referred By</label>
              <input
                name="referredBy"
                value={reportData.referredBy}
                disabled
                className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
              />
            </div>
          </div>
        </div>

        {/* Test Results Table */}
        <div className="mt-6">
          <h3 className="text-lg font-bold text-[#344CB7] mb-2">
            Test Results
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-blue-100">
                  <th className="border p-2 text-left">Test Name</th>
                  <th className="border p-2 text-left">Result</th>
                  <th className="border p-2 text-left">Normal Value</th>
                  <th className="border p-2 text-left">Units</th>
                </tr>
              </thead>
              {/* {JSON.stringify(reportData?.tests)} */}
              <tbody>

                {reportData?.tests?.map((test, testIndex) => (
                  <React.Fragment key={testIndex}>
                    {test?.fields?.map((field, fieldIndex) => (
                      <tr key={`${testIndex}-${fieldIndex}`}>
                        {/* Test Name */}
                        <td className="border p-2">
                          <input
                            type="text"
                            value={field.key}
                            disabled
                            className="w-13 p-1 border rounded-md bg-gray-100 font-semibold"
                          />
                        </td>

                        <td className="border p-2">
                          <input
                            type="text"
                            value={
                              test.results.find(r => r.fieldId === field._id.toString())?.value || ""
                            }
                            onChange={(e) =>
                              handleFieldChange(e, testIndex, field._id.toString(), e.target.value)
                            }
                            className="w-13 p-1 border rounded-md"
                          />
                        </td>


                        {/* Normal Value (Dynamic) */}
                        <td className="border p-2">
                          <input
                            type="text"
                            value={
                              field.rangeType === "boolean"
                                ? field.normalValue || ""
                                : field.rangeMode === "min-max"
                                  ? `${field.min ?? ""} - ${field.max ?? ""}`
                                  : field.rangeMode === "from"
                                    ? `From ${field.min ?? ""}`
                                    : field.rangeMode === "upto"
                                      ? `Up to ${field.max ?? ""}`
                                      : ""
                            }
                            disabled
                            className="w-13 p-1 border rounded-md bg-gray-100"
                          />
                        </td>

                        {/* Unit */}
                        <td className="border p-2">
                          <input
                            type="text"
                            value={field.unit}
                            disabled
                            className="w-13 p-1 border rounded-md bg-gray-100"
                          />
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>

            </table>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-center gap-4">

          <button
            onClick={handleSave}
            className="bg-green-500  text-white px-4 py-2 rounded-md"
          >
            Save
          </button>
          <button
            onClick={handleClose}
            className="bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            Close
          </button>

          <button
            onClick={handleDownloadPDF}
            className="bg-red-600 text-white px-4 py-2 rounded-md"
          >
            Download PDF
          </button>

        </div>
      </div>
    </div>
  );
};

export default LabReport;
