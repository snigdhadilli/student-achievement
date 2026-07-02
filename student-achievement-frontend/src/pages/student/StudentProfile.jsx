import { useEffect, useState } from "react";
import API from "../../services/api";
import AppLayout from "../../components/AppLayout";
import StudentSidebar from "../../components/StudentSidebar";

function StudentProfile() {
  const [user, setUser] = useState({});
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    loadProfile();
  }, []);

  const normalize = (value) =>
    value?.toString().trim().toLowerCase();

  const loadProfile = async () => {
    try {
      // ONLY USE ONE SOURCE (IMPORTANT)
      const loggedInUser =
        JSON.parse(localStorage.getItem("user")) || {};

      setUser(loggedInUser);

      const res = await API.get("/achievements");

      console.log("ALL ACHIEVEMENTS:", res.data);
      console.log("LOGGED USER:", loggedInUser);

      const filtered = res.data.filter(
        (item) =>
          normalize(item.studentId) ===
          normalize(loggedInUser.studentId)
      );

      console.log("MY ACHIEVEMENTS:", filtered);

      setAchievements(filtered);
    } catch (error) {
      console.error("Profile Load Error:", error);
    }
  };

  const totalAwards = achievements.filter(
    (item) => item.award && item.award.trim() !== ""
  ).length;

  return (
    <AppLayout sidebar={<StudentSidebar />}>
      <div style={{ padding: "30px" }}>
        <h1>Student Profile</h1>

        {/* PROFILE CARD */}
        <div
          className="card-modern"
          style={{ marginTop: "20px", maxWidth: "700px" }}
        >
          <div style={{ textAlign: "center", marginBottom: "25px" }}>
            <div
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                background: "#2563eb",
                color: "white",
                fontSize: "40px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "auto",
              }}
            >
              👨‍🎓
            </div>

            <h2 style={{ marginTop: "15px" }}>
              {user.name || "Student"}
            </h2>
          </div>

          <div><strong>Name:</strong> {user.name}</div>
          <div><strong>Email:</strong> {user.email}</div>
          <div><strong>Student ID:</strong> {user.studentId}</div>
          <div><strong>Role:</strong> {user.role}</div>
        </div>

        {/* STATS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <div className="card-modern">
            <h2>{achievements.length}</h2>
            <p>Total Achievements</p>
          </div>

          <div className="card-modern">
            <h2>{totalAwards}</h2>
            <p>Awards Won</p>
          </div>
        </div>

        {/* ACHIEVEMENTS LIST */}
        <div className="card-modern" style={{ marginTop: "30px" }}>
          <h3>My Achievements</h3>

          {achievements.length === 0 ? (
            <p>No Achievements Found</p>
          ) : (
            achievements.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: "12px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <strong>{item.title}</strong>
                <p>
                  {item.category} | {item.award}
                </p>
                <small>{item.date}</small>

                <p style={{ fontSize: "12px", color: "gray" }}>
                  {item.studentName} ({item.studentId})
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </AppLayout>
  );
}

export default StudentProfile;