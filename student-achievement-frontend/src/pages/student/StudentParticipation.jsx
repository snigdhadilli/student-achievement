import { useEffect, useState } from "react";
import StudentLayout from "../../components/StudentLayout";

function StudentParticipation() {
  const [participations, setParticipations] = useState([]);

  useEffect(() => {
    // ✅ FIX 1: correct key
    const user = JSON.parse(localStorage.getItem("user")) || {};

    const stored =
      JSON.parse(localStorage.getItem("participations")) || [];

    // ✅ FIX 2: safe ID fallback
    const userId = user.studentId || user.id || user.email;

    const myParticipations = stored.filter((item) => {
      const itemId = item.studentId || item.studentIdRef || item.email;
      return itemId === userId;
    });

    setParticipations(myParticipations);
  }, []);

  return (
    <StudentLayout>
      <div style={{ padding: "30px" }}>
        <h1>Participation History</h1>

        <p style={{ color: "#64748b", marginBottom: "20px" }}>
          Track your extracurricular participation records.
        </p>

        {/* STATS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <div className="card-modern">
            <h2>{participations.length}</h2>
            <p>Total Participations</p>
          </div>
        </div>

        {/* LIST */}
        <div className="card-modern">
          <h3>Participation Records</h3>

          {participations.length === 0 ? (
            <p>No participation records found.</p>
          ) : (
            participations.map((item, index) => (
              <div
                key={index}
                style={{
                  padding: "15px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <h4>{item.eventName}</h4>

                <p>
                  <strong>Date:</strong> {item.date}
                </p>

                <p>
                  <strong>Category:</strong> {item.category}
                </p>

                <p>
                  <strong>Status:</strong> {item.status}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </StudentLayout>
  );
}

export default StudentParticipation;