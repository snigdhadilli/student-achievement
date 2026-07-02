import { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";

function AdminReports() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("events");
      const parsed = stored ? JSON.parse(stored) : [];
      setEvents(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error("Error loading events:", error);
      setEvents([]);
    }
  }, []);

  // 📊 ANALYTICS
  const totalEvents = events.length;

  const today = new Date().toISOString().split("T")[0];

  const upcomingEvents = events.filter((e) => e.date >= today);

  const pastEvents = events.filter((e) => e.date < today);

  return (
    <div style={{ display: "flex" }}>
      
      {/* ✅ SIDEBAR FIX (MAIN FIX) */}
      <AdminSidebar />

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1>📊 Events Report & Analysis</h1>

        {/* SUMMARY CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
            gap: "20px",
            marginTop: "20px",
            marginBottom: "30px",
          }}
        >
          <div className="card-modern">
            <h2>{totalEvents}</h2>
            <p>Total Events</p>
          </div>

          <div className="card-modern">
            <h2>{upcomingEvents.length}</h2>
            <p>Upcoming Events</p>
          </div>

          <div className="card-modern">
            <h2>{pastEvents.length}</h2>
            <p>Past Events</p>
          </div>
        </div>

        {/* UPCOMING EVENTS */}
        <div className="card-modern" style={{ marginBottom: "20px" }}>
          <h3>🟢 Upcoming Events</h3>

          {upcomingEvents.length === 0 ? (
            <p>No upcoming events</p>
          ) : (
            upcomingEvents.map((event) => (
              <div
                key={event.id}
                style={{
                  padding: "10px",
                  borderBottom: "1px solid #eee",
                }}
              >
                <strong>{event.name}</strong>
                <p>{event.date}</p>
                <p>{event.location}</p>
              </div>
            ))
          )}
        </div>

        {/* ALL EVENTS */}
        <div className="card-modern">
          <h3>📋 All Events</h3>

          {events.length === 0 ? (
            <p>No events found</p>
          ) : (
            events.map((event) => (
              <div
                key={event.id}
                style={{
                  padding: "10px",
                  borderBottom: "1px solid #eee",
                }}
              >
                <strong>{event.name}</strong>
                <p>Date: {event.date}</p>
                <p>Venue: {event.location}</p>
                <p>{event.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminReports;