import { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [userRole, setUserRole] = useState("student");

  const [form, setForm] = useState({
    name: "",
    email: "",
    studentId: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleChange = (role) => {
    setUserRole(role);

    setForm({
      ...form,
      role: role,
    });
  };

  const validate = () => {
    let temp = {};

    if (form.name.trim().length < 3) {
      temp.name = "Name must be at least 3 characters";
    }

    if (!form.email.includes("@")) {
      temp.email = "Enter a valid email address";
    }

    if (form.studentId.trim().length < 3) {
      temp.studentId = "Student ID is required";
    }

    if (form.password.length < 8) {
      temp.password = "Password must be at least 8 characters";
    }

    if (form.password !== form.confirmPassword) {
      temp.confirmPassword = "Passwords do not match";
    }

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await API.post("/students", {
        name: form.name,
        email: form.email,
        studentId: form.studentId,
        password: form.password,
        role: userRole,
      });

      alert(
        `${
          userRole === "admin"
            ? "Admin"
            : "Student"
        } Registration Successful`
      );

      setForm({
        name: "",
        email: "",
        studentId: "",
        password: "",
        confirmPassword: "",
        role: "student",
      });

      setUserRole("student");

      navigate("/login");
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data);
      } else {
        alert(
          "Unable to connect to backend server"
        );
      }
    }
  };

  return (
    <div className="register-container">
      <div className="left-panel">
        <h1>AchieveTrack</h1>

        <p>
          Track, manage and showcase student
          extracurricular achievements, awards,
          certifications, participation records
          and accomplishments through a modern
          achievement management platform.
        </p>
      </div>

      <div className="right-panel">
        <form onSubmit={handleSubmit}>
          <h2>
            Create{" "}
            {userRole === "admin"
              ? "Admin"
              : "Student"}{" "}
            Account
          </h2>

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <div
              onClick={() =>
                handleRoleChange("student")
              }
              style={{
                flex: 1,
                padding: "12px",
                textAlign: "center",
                cursor: "pointer",
                borderRadius: "10px",
                fontWeight: "600",
                border:
                  userRole === "student"
                    ? "2px solid #2563eb"
                    : "1px solid #ddd",
                background:
                  userRole === "student"
                    ? "#eff6ff"
                    : "#fff",
              }}
            >
              👨‍🎓 Student
            </div>

            <div
              onClick={() =>
                handleRoleChange("admin")
              }
              style={{
                flex: 1,
                padding: "12px",
                textAlign: "center",
                cursor: "pointer",
                borderRadius: "10px",
                fontWeight: "600",
                border:
                  userRole === "admin"
                    ? "2px solid #2563eb"
                    : "1px solid #ddd",
                background:
                  userRole === "admin"
                    ? "#eff6ff"
                    : "#fff",
              }}
            >
              🏆 Admin
            </div>
          </div>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />
          <p className="error">{errors.name}</p>

          <input
            type="text"
            name="studentId"
            placeholder="Student ID"
            value={form.studentId}
            onChange={handleChange}
          />
          <p className="error">
            {errors.studentId}
          </p>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />
          <p className="error">{errors.email}</p>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          <p className="error">
            {errors.password}
          </p>

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          <p className="error">
            {errors.confirmPassword}
          </p>

          <button
            type="submit"
            className="register-btn"
          >
            Create{" "}
            {userRole === "admin"
              ? "Admin"
              : "Student"}{" "}
            Account
          </button>

          <p className="login-link">
            Already have an account?
            <Link to="/login">
              {" "}
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;