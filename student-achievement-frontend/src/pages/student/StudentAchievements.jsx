import { useEffect, useState } from "react";
import axios from "axios";
import API from "../../services/api";
import StudentLayout from "../../components/StudentLayout";

function StudentAchievements() {
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = async () => {
    try {
      const response = await axios.get(
        "http://localhost:9094/achievements"
      );

      setAchievements(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <StudentLayout>
      <div style={{ padding: "30px" }}>
        <h1>My Achievements</h1>

        <div className="card-modern">
          {achievements.length === 0 ? (
            <p>No achievements available.</p>
          ) : (
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Award</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {achievements.map((item) => (
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>{item.category}</td>
                    <td>{item.award}</td>
                    <td>{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </StudentLayout>
  );
}

export default StudentAchievements;