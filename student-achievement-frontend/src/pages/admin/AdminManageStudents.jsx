import { useEffect, useState } from "react";
import API from "../../services/api";
import AppLayout from "../../components/AppLayout";
import AdminSidebar from "../../components/AdminSidebar";

function AdminManageStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    studentId: "",
    role: "",
  });

  // LOAD
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const res = await API.get("/students");
      setStudents(res.data);
    } catch (err) {
      console.error("LOAD ERROR:", err);
    }
  };

  // DELETE
  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      await API.delete(`/students/${id}`);
      loadStudents();
    } catch (err) {
      console.error("DELETE ERROR:", err);
    }
  };

  // EDIT CLICK
  const handleEdit = (student) => {
    setEditId(student.id);

    setForm({
      name: student.name || "",
      email: student.email || "",
      studentId: student.studentId || "",
      role: student.role || "",
    });
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // UPDATE (FIXED - ONLY ONE VERSION)
  const updateStudent = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/students/${editId}`, form);

      alert("Student updated successfully");

      setEditId(null);

      setForm({
        name: "",
        email: "",
        studentId: "",
        role: "",
      });

      loadStudents();
    } catch (err) {
      console.error("UPDATE ERROR:", err);
      alert("Failed to update student");
    }
  };

  // SEARCH
  const filtered = students.filter((s) =>
    `${s.name || ""} ${s.email || ""} ${s.studentId || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AppLayout sidebar={<AdminSidebar />}>
      <div style={{ padding: "30px" }}>
        <h1>Manage Students</h1>

        {/* SEARCH */}
        <input
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        {/* EDIT FORM */}
        {editId && (
          <form
            onSubmit={updateStudent}
            style={{
              marginBottom: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              background: "#fff",
            }}
          >
            <h3>Edit Student</h3>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
            />

            <input
              name="studentId"
              value={form.studentId}
              onChange={handleChange}
              placeholder="Student ID"
            />

            <input
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder="Role"
            />

            <button
              type="submit"
              style={{
                padding: "10px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "8px",
              }}
            >
              Update Student
            </button>
          </form>
        )}

        {/* TABLE */}
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Student ID</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                  No Students Found
                </td>
              </tr>
            ) : (
              filtered.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.studentId}</td>
                  <td>{s.role}</td>

                  <td>
                    <button
                      onClick={() => handleEdit(s)}
                      style={{
                        marginRight: "10px",
                        padding: "6px 10px",
                        background: "#f59e0b",
                        border: "none",
                        color: "white",
                        borderRadius: "5px",
                      }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteStudent(s.id)}
                      style={{
                        padding: "6px 10px",
                        background: "#ef4444",
                        border: "none",
                        color: "white",
                        borderRadius: "5px",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}

export default AdminManageStudents;