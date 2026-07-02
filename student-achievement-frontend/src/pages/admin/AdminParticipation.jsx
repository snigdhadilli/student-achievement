import { useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";

function AdminParticipation() {
  const [data, setData] = useState({
    studentId: "",
    eventName: "",
    category: "",
    date: "",
    status: "Participated",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ SAFE LOAD
    const participations =
      JSON.parse(localStorage.getItem("participations")) || [];

    // ✅ ADD ID (IMPORTANT FIX)
    const newEntry = {
      id: Date.now(),
      ...data,
    };

    const updated = [...participations, newEntry];

    localStorage.setItem("participations", JSON.stringify(updated));

    alert("Participation Added Successfully");

    setData({
      studentId: "",
      eventName: "",
      category: "",
      date: "",
      status: "Participated",
    });
  };

  return (
    <div style={{ display: "flex" }}>
      
      {/* SIDEBAR FIX */}
      <AdminSidebar />

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Manage Participation</h1>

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
              value={data.studentId}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="eventName"
              placeholder="Event Name"
              value={data.eventName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={data.category}
              onChange={handleChange}
            />

            <input
              type="date"
              name="date"
              value={data.date}
              onChange={handleChange}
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
              Add Participation
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminParticipation;