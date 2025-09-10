import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { collection, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore";
import "./ManageUsers.css";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const usersRef = collection(db, "users");

  // Fetch users from Firestore
  const fetchUsers = async () => {
    const snapshot = await getDocs(usersRef);
    setUsers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Toggle ban/unban
  const toggleBan = async (id, currentStatus) => {
    await updateDoc(doc(db, "users", id), { banned: !currentStatus });
    fetchUsers();
  };

  // Delete user
  const deleteUser = async (id) => {
    await deleteDoc(doc(db, "users", id));
    fetchUsers();
  };

  return (
    <div className="manage-users">
      <h2>Manage Users</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name || "No name"}</td>
              <td>{user.email || "No email"}</td>
              <td>{user.banned ? "Banned" : "Active"}</td>
              <td>
                <button onClick={() => toggleBan(user.id, user.banned)}>
                  {user.banned ? "Unban" : "Ban"}
                </button>
                <button onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
