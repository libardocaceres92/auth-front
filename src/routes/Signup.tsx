import { useState } from "react";
import DefaultLayout from "../layout/DefaultLayout";
import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import { API_URL } from "../auth/constants";

export default function Signup() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmacion, setConfirmacion] = useState("");

  const auth = useAuth(); // Assuming you have a custom hook for authentication

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, username, password }),
      });
      
      const json = await response.json(); 

      if (response.ok) {
        console.log("User created successfully");
        setConfirmacion(json.body.message);
      } else {
        console.error("Something went wrong:");
      }

      // Handle successful signup (e.g., redirect to login page)
    } catch (error) {
      console.error("Error during signup:", error);
    }
  }

  if (auth.isAuthenticated) {
    return <Navigate to="/dashboard" />; // Redirect to dashboard if already authenticated
  }

  return (
    <DefaultLayout>
      <form className="form" onSubmit={handleSubmit}>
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

        <label>{confirmacion}</label>

        <button type="submit">Crear usuario</button>
      </form>
    </DefaultLayout>
  );
}
