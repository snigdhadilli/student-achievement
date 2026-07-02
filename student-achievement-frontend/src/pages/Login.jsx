import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      const user = response.data;

      if (!user || !user.id) {
        setError("Invalid Email or Password");
        return;
      }

      if (user.role !== role) {
        setError(`This account is registered as ${user.role}`);
        return;
      }

      // ✅ ONLY REMOVE SESSION DATA (NOT EVENTS/CERTIFICATES)
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      localStorage.removeItem("isLoggedIn");

      // store new session
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role);
      localStorage.setItem("isLoggedIn", "true");

      navigate(
        user.role === "admin"
          ? "/admin/dashboard"
          : "/student/dashboard",
        { replace: true }
      );

    } catch (error) {
      console.error(error);

      if (error.response?.status === 404) {
        setError("User not found");
      } else {
        setError("Invalid Email or Password");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#2563eb,#1e40af)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}>
      <div style={{
        width: "500px",
        background: "white",
        borderRadius: "20px",
        padding: "40px",
        boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
      }}>

        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
          Achievement Portal
        </h2>

        <p style={{ textAlign: "center", color: "#64748b", marginBottom: "30px" }}>
          Login to Continue
        </p>

        {/* ROLE SELECT */}
        <div style={{ display: "flex", gap: "15px", marginBottom: "25px" }}>
          <div
            onClick={() => setRole("student")}
            style={{
              flex: 1,
              padding: "15px",
              textAlign: "center",
              border: role === "student" ? "2px solid #2563eb" : "1px solid #ddd",
              borderRadius: "12px",
              cursor: "pointer",
              background: role === "student" ? "#eff6ff" : "white",
              fontWeight: "600",
            }}
          >
            👨‍🎓 Student
          </div>

          <div
            onClick={() => setRole("admin")}
            style={{
              flex: 1,
              padding: "15px",
              textAlign: "center",
              border: role === "admin" ? "2px solid #2563eb" : "1px solid #ddd",
              borderRadius: "12px",
              cursor: "pointer",
              background: role === "admin" ? "#eff6ff" : "white",
              fontWeight: "600",
            }}
          >
            🏆 Admin
          </div>
        </div>

        {error && (
          <div style={{
            background: "#fee2e2",
            color: "#b91c1c",
            padding: "10px",
            borderRadius: "8px",
            marginBottom: "15px",
          }}>
            {error}
          </div>
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            background: "linear-gradient(135deg,#2563eb,#1e40af)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {loading ? "Logging In..." : `Login as ${role}`}
        </button>
      </div>
    </div>
  );
}

export default Login;