import { useState } from "react";
import API from "../../services/api";
import AppLayout from "../../components/AppLayout";
import AdminSidebar from "../../components/AdminSidebar";

function AdminAddAchievement() {
  const [achievement, setAchievement] = useState({
    studentName: "",
    studentId: "",
    title: "",
    category: "",
    award: "",
    date: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setAchievement({
      ...achievement,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !achievement.studentName ||
      !achievement.studentId ||
      !achievement.title ||
      !achievement.category ||
      !achievement.award ||
      !achievement.date
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      console.log("Sending Data:", achievement);

      const response = await API.post(
        "/achievements",
        achievement
      );

      console.log("Response:", response.data);

      alert("Achievement Added Successfully");

      setAchievement({
        studentName: "",
        studentId: "",
        title: "",
        category: "",
        award: "",
        date: "",
      });
    } catch (error) {
      console.error("Achievement Error:", error);

      if (error.response) {
        alert(
          "Backend Error: " +
            JSON.stringify(error.response.data)
        );
      } else if (error.request) {
        alert(
          "No response received from backend."
        );
      } else {
        alert("Error: " + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout sidebar={<AdminSidebar />}>
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow:
            "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            marginBottom: "25px",
            color: "#1e293b",
          }}
        >
          Add Achievement
        </h1>

        <form onSubmit={handleSubmit}>

          <div style={{ marginBottom: "20px" }}>
            <label>Student Name</label>

            <input
              type="text"
              name="studentName"
              value={achievement.studentName}
              onChange={handleChange}
              placeholder="Enter Student Name"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "10px",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Student ID</label>

            <input
              type="text"
              name="studentId"
              value={achievement.studentId}
              onChange={handleChange}
              placeholder="Enter Student ID"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "10px",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Achievement Title</label>

            <input
              type="text"
              name="title"
              value={achievement.title}
              onChange={handleChange}
              placeholder="Enter Achievement Title"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "10px",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Category</label>

            <input
              type="text"
              name="category"
              value={achievement.category}
              onChange={handleChange}
              placeholder="Technical / Sports / Cultural"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "10px",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Award</label>

            <input
              type="text"
              name="award"
              value={achievement.award}
              onChange={handleChange}
              placeholder="Winner / Runner Up / Certificate"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "10px",
              }}
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label>Date</label>

            <input
              type="date"
              name="date"
              value={achievement.date}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "10px",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              background:
                "linear-gradient(135deg,#2563eb,#1e40af)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "600",
            }}
          >
            {loading
              ? "Saving..."
              : "Add Achievement"}
          </button>
        </form>
      </div>
    </AppLayout>
  );
}

export default AdminAddAchievement;