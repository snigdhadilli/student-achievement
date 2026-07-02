import React from "react";
import API from "../../services/api";
function AdminVerifyAchievements() {
  return (
    <div className="card-modern">
      <h2>Verify Achievements</h2>

      <table width="100%">
        <thead>
          <tr>
            <th>Student</th>
            <th>Achievement</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Rahul</td>
            <td>Hackathon Winner</td>
            <td>Pending</td>
            <td>
              <button>Approve</button>
              <button>Reject</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default AdminVerifyAchievements;