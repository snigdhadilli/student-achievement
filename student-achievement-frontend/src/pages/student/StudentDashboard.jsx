import { useEffect, useState } from "react";
import API from "../../services/api";
import StudentLayout from "../../components/StudentLayout";

function StudentDashboard() {
  const [stats, setStats] = useState({
    achievements: 0,
    events: 0,
    certificates: 0,
    participations: 0,
  });

  const [achievements, setAchievements] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadDashboard();
    loadAchievements();
    loadEvents();
  }, []);

  // DASHBOARD STATS
  const loadDashboard = async () => {
    try {
      const response = await API.get("/dashboard");
      setStats(response.data);
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  // ACHIEVEMENTS
  const loadAchievements = async () => {
    try {
      const response = await API.get("/achievements");
      setAchievements(response.data);
    } catch (error) {
      console.error("Achievement Error:", error);
    }
  };

  // ✅ FIXED EVENTS (NOW USES LOCALSTORAGE LIKE ADMIN)
  const loadEvents = () => {
    try {
      const stored = localStorage.getItem("events");
      const parsed = stored ? JSON.parse(stored) : [];

      setEvents(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error("Event Error:", error);
      setEvents([]);
    }
  };

  return (
    <StudentLayout>
      <div style={{ padding: "30px" }}>
        <h1 style={{ marginBottom: "25px", color: "#1e293b" }}>
          Student Dashboard
        </h1>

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
            <h2>{stats.achievements}</h2>
            <p>Total Achievements</p>
          </div>

          <div className="card-modern">
            <h2>{stats.participations}</h2>
            <p>Participations</p>
          </div>

          <div className="card-modern">
            <h2>{events.length}</h2>
            <p>Events</p>
          </div>

          <div className="card-modern">
            <h2>{stats.certificates}</h2>
            <p>Certificates</p>
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="card-modern" style={{ marginBottom: "25px" }}>
          <h3 style={{ marginBottom: "15px" }}>
            Recent Achievements
          </h3>

          {achievements.length === 0 ? (
            <p>No achievements available.</p>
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
                <p>{item.category}</p>
                <small>{item.date}</small>
              </div>
            ))
          )}
        </div>

        {/* EVENTS - FIXED */}
        <div className="card-modern">
          <h3 style={{ marginBottom: "15px" }}>
            Upcoming Events
          </h3>

          {events.length === 0 ? (
            <p>No upcoming events.</p>
          ) : (
            events.map((event, index) => (
              <div
                key={event.id || index}
                style={{
                  padding: "12px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <strong>{event.name}</strong>

                <p>
                  <strong>Venue:</strong> {event.location}
                </p>

                <small>{event.date}</small>

                <p>{event.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </StudentLayout>
  );
}

export default StudentDashboard;