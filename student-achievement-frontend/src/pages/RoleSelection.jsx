import { useNavigate } from "react-router-dom";

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg,#2563eb,#1e40af)",
      }}
    >
      <div
        style={{
          textAlign: "center",
          width: "900px",
        }}
      >
        <h1
          style={{
            color: "white",
            marginBottom: "50px",
            fontSize: "48px",
          }}
        >
          Choose Your Role
        </h1>

        <div
          style={{
            display: "flex",
            gap: "30px",
            justifyContent: "center",
          }}
        >
          <div
            onClick={() => navigate("/register")}
            style={{
              width: "350px",
              background: "white",
              padding: "40px",
              borderRadius: "20px",
              cursor: "pointer",
            }}
          >
            <h2>👨‍🎓 Student</h2>
            <p>View achievements and participation records</p>
            <button className="register-btn">
              Continue
            </button>
          </div>

          <div
            onClick={() => navigate("/login")}
            style={{
              width: "350px",
              background: "white",
              padding: "40px",
              borderRadius: "20px",
              cursor: "pointer",
            }}
          >
            <h2>🏆 Admin</h2>
            <p>Manage students and achievements</p>
            <button className="register-btn">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoleSelection;