import { Link, useNavigate } from "react-router-dom";
import { logout } from "../utils/logout";

function AdminSidebar() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        width: "280px",
        minHeight: "100vh",
        background: "linear-gradient(180deg, #111827, #1f2937)",
        padding: "30px",
        color: "white",
        boxShadow: "4px 0 20px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* MENU */}
      <div>
        <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
          🏆 Admin Portal
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link className="sidebar-link" to="/admin/dashboard">📊 Dashboard</Link>
          <Link className="sidebar-link" to="/admin/add-achievement">➕ Add Achievement</Link>
          <Link className="sidebar-link" to="/admin/manage-students">👨‍🎓 Manage Students</Link>
          <Link className="sidebar-link" to="/admin/participation">🎯 Participation</Link>
          <Link className="sidebar-link" to="/admin/certificates">📜 Certificates</Link>
          <Link className="sidebar-link" to="/admin/events">📅 Events</Link>
          <Link className="sidebar-link" to="/admin/reports">📈 Reports</Link>
        </div>
      </div>

      {/* LOGOUT */}
      <button
        onClick={() => logout(navigate)}
        style={{
          marginTop: "20px",
          padding: "12px",
          background: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        🚪 Logout
      </button>
    </div>
  );
}

export default AdminSidebar;