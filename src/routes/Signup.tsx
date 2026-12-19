import { useState } from "react";
import DefaultLayout from "../layout/DefaultLayout";
import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";

export default function Signup() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const auth = useAuth(); // Assuming you have a custom hook for authentication

  if (auth.isAuthenticated) {
    return <Navigate to="/dashboard" />; // Redirect to dashboard if already authenticated
  }

  return (
    <DefaultLayout>
      <form className="form">
        <h1>Sign Up</h1>

        <label>Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Username:</label>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password:</label>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Crear usuario</button>
      </form>
    </DefaultLayout>
  );
}
