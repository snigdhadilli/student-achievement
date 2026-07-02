import { useNavigate } from "react-router-dom";

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("isLoggedIn");

    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        marginTop: "20px",
        padding: "10px",
        background: "red",
        color: "white",
        border: "none",
        borderRadius: "8px",
        width: "100%",
        cursor: "pointer"
      }}
    >
      Logout
    </button>
  );
}

export default LogoutButton;