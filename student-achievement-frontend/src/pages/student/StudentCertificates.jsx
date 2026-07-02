import { useEffect, useState } from "react";
import StudentLayout from "../../components/StudentLayout";

function StudentCertificates() {
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    // ✅ FIX 1: correct key
    const user = JSON.parse(localStorage.getItem("user")) || {};

    const allCertificates =
      JSON.parse(localStorage.getItem("certificates")) || [];

    // ✅ FIX 2: safe fallback for ID mismatch
    const userId = user.studentId || user.id || user.email;

    const myCertificates = allCertificates.filter((item) => {
      const itemId = item.studentId || item.studentIdRef || item.email;
      return itemId === userId;
    });

    setCertificates(myCertificates);
  }, []);

  return (
    <StudentLayout>
      <div style={{ padding: "30px" }}>
        <h1>My Certificates</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {certificates.length === 0 ? (
            <div className="card-modern">
              No Certificates Available
            </div>
          ) : (
            certificates.map((item, index) => (
              <div key={index} className="card-modern">
                <h3>{item.certificateName}</h3>

                <p>
                  <strong>Issued By:</strong> {item.issuer}
                </p>

                <p>
                  <strong>Date:</strong> {item.issueDate}
                </p>

                <p>
                  <strong>Student:</strong> {item.studentName}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </StudentLayout>
  );
}

export default StudentCertificates;