import { useEffect, useState } from "react";
import API from "../../services/api";
import AppLayout from "../../components/AppLayout";
import AdminSidebar from "../../components/AdminSidebar";
function AdminDashboard() {
  const [stats, setStats] = useState({
    students: 0,
    achievements: 0,
    events: 0,
    certificates: 0,
    participations: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await API.get("/dashboard");
      setStats(response.data);
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  return (
    <AppLayout sidebar={<AdminSidebar />}>
      <div style={{ padding: "30px" }}>
        <h1
          style={{
            marginBottom: "25px",
            color: "#1e293b",
          }}
        >
          Admin Dashboard
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
          }}
        >
          <div className="card-modern">
            <h2>{stats.students}</h2>
            <p>Total Students</p>
          </div>

          <div className="card-modern">
            <h2>{stats.achievements}</h2>
            <p>Total Achievements</p>
          </div>

          <div className="card-modern">
            <h2>{stats.events}</h2>
            <p>Total Events</p>
          </div>

          <div className="card-modern">
            <h2>{stats.certificates}</h2>
            <p>Total Certificates</p>
          </div>

          <div className="card-modern">
            <h2>{stats.participations}</h2>
            <p>Total Participations</p>
          </div>
        </div>

        <div
          className="card-modern"
          style={{ marginTop: "30px" }}
        >
          <h3>System Overview</h3>

          <p>
            Manage students, achievements,
            certificates, events and participation
            records from one place.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}

export default AdminDashboard;