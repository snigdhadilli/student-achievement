import { useNavigate } from "react-router-dom";

function AdminNavbar() {
const navigate = useNavigate();

const handleLogout = () => {
localStorage.clear();
navigate("/login");
};

return (
<nav
style={{
height: "70px",
background: "#ffffff",
display: "flex",
justifyContent: "space-between",
alignItems: "center",
padding: "0 30px",
boxShadow: "0 2px 15px rgba(0,0,0,0.08)",
}}
> <div>
<h2 style={{ color: "#1e293b" }}>
🏆 Admin Dashboard </h2> </div>

```
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "15px",
    }}
  >
    <span>Welcome Admin</span>

    <button
      onClick={handleLogout}
      style={{
        background: "#ef4444",
        color: "white",
        border: "none",
        padding: "10px 18px",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      Logout
    </button>
  </div>
</nav>


);
}

export default AdminNavbar;
