import { useState } from "react";
import DefaultLayout from "../layout/DefaultLayout";
import { useAuth } from "../auth/AuthProvider";
import { Navigate, useNavigate } from "react-router-dom";
import type { AuthResponseError, AuthResponse } from "../types/types";
import { API_URL } from "../auth/constants";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const auth = useAuth(); // Assuming you have a custom hook for authentication
  const [errorResponse, setErrorResponse] = useState("");

  const goTo = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setErrorResponse("");

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        console.log("Login successful");
        goTo("/");

        const json = await response.json() as AuthResponse;
        console.log("Login successful response:", json);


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

  if(auth.isAuthenticated) {
    return <Navigate to ="/dashboard" />; // Redirect to dashboard if already authenticated
  }

  return (
      <DefaultLayout>
        <form className="form" onSubmit={handleSubmit}>
          <h1>Login</h1>

          {errorResponse && <div className="errorMessage">{errorResponse}</div>}

          <label>Username:</label>
          <input type="text" name="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />

          <label>Password:</label>
          <input type="password" name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit">Login</button>
        </form>
      </DefaultLayout>
  )
}