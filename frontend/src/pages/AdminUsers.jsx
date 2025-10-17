import React, { useEffect, useState } from "react";
import axios from "../api/api";
import UserCard from "../components/UserCard";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/admin/users", {
        withCredentials: true, // send cookies for auth
      });
      setUsers(data.user);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>All Users (Admin)</h2>
      <div className="user-grid">
        {users.map((user) => (
          <UserCard key={user._id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default AdminUsers;
