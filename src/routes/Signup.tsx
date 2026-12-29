import { useState } from "react";
import DefaultLayout from "../layout/DefaultLayout";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import { API_URL } from "../auth/constants";
import type { AuthResponseError } from "../types/types";

export default function Signup() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmacion, setConfirmacion] = useState("");
  const [errorResponse, setErrorResponse] = useState("");

  const auth = useAuth(); // Assuming you have a custom hook for authentication
  const goTo = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setErrorResponse("");
      setConfirmacion("");

      const response = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, username, password }),
      });

      if (response.ok) {
        console.log("User created successfully");
        goTo("/");
      } else {
        console.error("Something went wrong:");

        const json = await response.json() as AuthResponseError;

        setErrorResponse(json.body.error);
        return;
      }
    } catch (error) {
      console.error("Error during signup:", error);
      setErrorResponse("No se pudo procesar el registro.");
    }
  }

  if (auth.isAuthenticated) {
    return <Navigate to="/dashboard" />; // Redirect to dashboard if already authenticated
  }

  return (
    <DefaultLayout>
      <form className="form" onSubmit={handleSubmit}>
        <h1>Sign Up</h1>

        {errorResponse && <div className="errorMessage">{errorResponse}</div>}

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
