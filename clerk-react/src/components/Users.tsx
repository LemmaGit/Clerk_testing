import { useEffect, useState } from "react";
import { fetchUsers } from "../api/usersApi";
import type User from "../types/user";

const useFetchUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const initFetchUsers = async () => {
    const response = await fetchUsers();
    setUsers(response.data);
  };

  return { users, initFetchUsers };
};

const Users = () => {
  const { users, initFetchUsers } = useFetchUsers();
  useEffect(() => {
    initFetchUsers();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Users List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id} className="mb-2 p-2 border-b">
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-600">{user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
