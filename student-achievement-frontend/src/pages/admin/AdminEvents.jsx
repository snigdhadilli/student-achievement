import { useState, useEffect } from "react";
import AdminSidebar from "../../components/AdminSidebar";

function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [eventData, setEventData] = useState({
    name: "",
    date: "",
    location: "",
    description: "",
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("events");
      const parsed = stored ? JSON.parse(stored) : [];
      setEvents(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error(error);
      setEvents([]);
    }
  }, []);

  const handleChange = (e) => {
    setEventData({
      ...eventData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEvent = {
      id: Date.now(),
      ...eventData,
    };

    const updated = [...events, newEvent];

    setEvents(updated);
    localStorage.setItem("events", JSON.stringify(updated));

    setEventData({
      name: "",
      date: "",
      location: "",
      description: "",
    });
  };

  const deleteEvent = (id) => {
    const updated = events.filter((e) => e.id !== id);
    setEvents(updated);
    localStorage.setItem("events", JSON.stringify(updated));
  };

  return (
    <div style={{ display: "flex" }}>
      {/* ✅ SIDEBAR ADDED */}
      <AdminSidebar />

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Manage Events</h1>

        {/* FORM */}
        <div
          className="card-modern"
          style={{ marginTop: "20px", maxWidth: "800px" }}
        >
          <h3>Add New Event</h3>

          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              marginTop: "15px",
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Event Name"
              value={eventData.name}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="date"
              value={eventData.date}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="location"
              placeholder="Venue / Location"
              value={eventData.location}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Event Description"
              value={eventData.description}
              onChange={handleChange}
              rows="4"
            />

            <button
              type="submit"
              style={{
                padding: "12px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "10px",
              }}
            >
              Add Event
            </button>
          </form>
        </div>

        {/* LIST */}
        <div className="card-modern" style={{ marginTop: "30px" }}>
          <h3>Upcoming Events</h3>

          {events.length === 0 ? (
            <p>No Events Available</p>
          ) : (
            events.map((event) => (
              <div
                key={event.id}
                style={{
                  padding: "15px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <h4>{event.name}</h4>
                <p><strong>Date:</strong> {event.date}</p>
                <p><strong>Venue:</strong> {event.location}</p>
                <p>{event.description}</p>

                <button
                  onClick={() => deleteEvent(event.id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    marginTop: "10px",
                    borderRadius: "6px",
                  }}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminEvents;