import { useEffect, useState } from "react";
import StudentLayout from "../../components/StudentLayout";
import API from "../../services/api";

function StudentPortfolio() {
  const [user, setUser] = useState({});
  const [achievements, setAchievements] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [participations, setParticipations] = useState([]);

  useEffect(() => {
    loadPortfolio();
  }, []);

  const normalize = (v) =>
    v?.toString().trim().toLowerCase();

  const loadPortfolio = async () => {
    try {
      const currentUser =
        JSON.parse(localStorage.getItem("user")) || {};

      setUser(currentUser);

      const userId =
        currentUser.studentId || currentUser.id || currentUser.email;

      // ---------------- ACHIEVEMENTS ----------------
      const res = await API.get("/achievements");

      const filteredAchievements = res.data.filter((item) => {
        const itemId =
          item.studentId || item.id || item.email;

        return normalize(itemId) === normalize(userId);
      });

      setAchievements(filteredAchievements);

      // ---------------- FUTURE READY (OPTIONAL API) ----------------
      try {
        const certRes = await API.get("/certificates");
        const filteredCerts = certRes.data.filter((item) => {
          const itemId =
            item.studentId || item.id || item.email;
          return normalize(itemId) === normalize(userId);
        });
        setCertificates(filteredCerts);
      } catch {
        setCertificates([]);
      }

      try {
        const partRes = await API.get("/participation");
        const filteredParts = partRes.data.filter((item) => {
          const itemId =
            item.studentId || item.id || item.email;
          return normalize(itemId) === normalize(userId);
        });
        setParticipations(filteredParts);
      } catch {
        setParticipations([]);
      }

    } catch (error) {
      console.error("Portfolio Error:", error);
    }
  };

  const awardsWon = achievements.filter(
    (item) => item.award && item.award.trim() !== ""
  ).length;

  return (
    <StudentLayout>
      <div style={{ padding: "30px" }}>
        <h1>Student Portfolio</h1>

        {/* PROFILE */}
        <div className="card-modern" style={{ marginTop: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background: "#2563eb",
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "36px",
              }}
            >
              👨‍🎓
            </div>

            <div>
              <h2>{user.name || "Student"}</h2>
              <p>{user.email}</p>
              <p>ID: {user.studentId || user.id}</p>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginTop: "25px",
          }}
        >
          <div className="card-modern">
            <h2>{achievements.length}</h2>
            <p>Achievements</p>
          </div>

          <div className="card-modern">
            <h2>{certificates.length}</h2>
            <p>Certificates</p>
          </div>

          <div className="card-modern">
            <h2>{participations.length}</h2>
            <p>Participations</p>
          </div>

          <div className="card-modern">
            <h2>{awardsWon}</h2>
            <p>Awards Won</p>
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="card-modern" style={{ marginTop: "30px" }}>
          <h3>Achievements</h3>

          {achievements.length === 0 ? (
            <p>No Achievements Available</p>
          ) : (
            achievements.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: "10px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <strong>{item.title}</strong>
                <p>{item.category}</p>
                <p>{item.award}</p>
                <p>{item.date}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </StudentLayout>
  );
}

export default StudentPortfolio;