import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  function addUser(newUser) {
    setUsers((prev) => [newUser, ...prev])
  }

  function deleteUser(id) {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  }

  return (
    <UserContext.Provider value={{ users, deleteUser, addUser }}>
      {children}
    </UserContext.Provider>
  );
}
