import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>404</h1>
      <h2 style={styles.subtitle}>Page Not Found</h2>
      <p style={styles.text}>
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <Link to="/home" style={styles.button}>
        Go to Home
      </Link>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    backgroundColor: "#f8fafc",
  },
  title: {
    fontSize: "80px",
    margin: "0",
    color: "#ef4444",
  },
  subtitle: {
    fontSize: "28px",
    margin: "10px 0",
  },
  text: {
    color: "#64748b",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#1e293b",
    color: "white",
    textDecoration: "none",
    borderRadius: "6px",
  },
};

export default NotFoundPage;