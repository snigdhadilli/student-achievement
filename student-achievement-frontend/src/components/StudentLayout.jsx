import StudentSidebar from "./StudentSidebar";

function StudentLayout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <StudentSidebar />

      <div
        style={{
          flex: 1,
          background: "#f8fafc",
          padding: "30px",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default StudentLayout;