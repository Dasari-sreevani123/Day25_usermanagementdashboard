import React, { useEffect, useState } from "react";
import "./UserDashboard.css";

export default function UserDashboard() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [error, setError] = useState("");

  // Fetch all users on initial load
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then(setUsers)
      .catch(() => setError("Could not load users"));
  }, []);

  // Fetch details when a user is selected
  useEffect(() => {
    if (selectedUserId) {
      fetch(`https://jsonplaceholder.typicode.com/users/${selectedUserId}`)
        .then((res) => res.json())
        .then(setSelectedUser)
        .catch(() => setError("Could not load user details"));
    }
  }, [selectedUserId]);

  return (
    <div className="dashboard">
      <h2>👥 User Management Dashboard</h2>

      {error && <p className="error">{error}</p>}

      {/* Users List */}
      <div className="user-list">
        <h3>Users</h3>
        <ul>
          {users.map((u) => (
            <li key={u.id} onClick={() => setSelectedUserId(u.id)}>
              {u.name} ({u.email})
            </li>
          ))}
        </ul>
      </div>

      {/* User Details Below */}
      <div className="user-details">
        <h3>Profile Details</h3>
        {selectedUser ? (
          <div className="user-card">
            <p><b>Name:</b> {selectedUser.name}</p>
            <p><b>Email:</b> {selectedUser.email}</p>
            <p><b>Phone:</b> {selectedUser.phone}</p>
            <p><b>Website:</b> {selectedUser.website}</p>
            <p><b>Company:</b> {selectedUser.company?.name}</p>
          </div>
        ) : (
          <p>Select a user to view details</p>
        )}
      </div>
    </div>
  );
}
