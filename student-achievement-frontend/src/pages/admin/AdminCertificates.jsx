import { useState, useEffect } from "react";
import AdminSidebar from "../../components/AdminSidebar";

function AdminCertificates() {
  const [certificates, setCertificates] = useState([]);
  const [certificate, setCertificate] = useState({
    studentId: "",
    studentName: "",
    certificateName: "",
    issuer: "",
    issueDate: "",
  });

  // ✅ SAFE LOAD
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("certificates")) || [];
      setCertificates(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setCertificates([]);
    }
  }, []);

  const handleChange = (e) => {
    setCertificate({
      ...certificate,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCertificate = {
      id: Date.now(),
      ...certificate,
    };

    const updatedCertificates = [...certificates, newCertificate];

    setCertificates(updatedCertificates);
    localStorage.setItem("certificates", JSON.stringify(updatedCertificates));

    setCertificate({
      studentId: "",
      studentName: "",
      certificateName: "",
      issuer: "",
      issueDate: "",
    });

    alert("Certificate Added Successfully");
  };

  return (
    <div style={{ display: "flex" }}>
      
      {/* SIDEBAR FIX (MAIN FIX) */}
      <AdminSidebar />

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Certificate Management</h1>

        {/* FORM */}
        <div
          className="card-modern"
          style={{ maxWidth: "700px", marginTop: "20px" }}
        >
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <input
              type="text"
              name="studentId"
              placeholder="Student ID"
              value={certificate.studentId}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="studentName"
              placeholder="Student Name"
              value={certificate.studentName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="certificateName"
              placeholder="Certificate Name"
              value={certificate.certificateName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="issuer"
              placeholder="Issued By"
              value={certificate.issuer}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="issueDate"
              value={certificate.issueDate}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              style={{
                padding: "12px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "8px",
              }}
            >
              Add Certificate
            </button>
          </form>
        </div>

        {/* LIST */}
        <div className="card-modern" style={{ marginTop: "30px" }}>
          <h3>All Certificates</h3>

          {certificates.length === 0 ? (
            <p>No Certificates Available</p>
          ) : (
            certificates.map((c) => (
              <div
                key={c.id}
                style={{
                  padding: "15px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <h4>{c.certificateName}</h4>
                <p>Student: {c.studentName}</p>
                <p>ID: {c.studentId}</p>
                <p>Issued By: {c.issuer}</p>
                <p>Date: {c.issueDate}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminCertificates;