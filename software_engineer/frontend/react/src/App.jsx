import { useState, useEffect } from "react";
import "./App.css"

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [token, setToken] = useState("");
  const [resources, setResources] = useState([]);

  const API_URL = "http://127.0.0.1:8000";


  const handleRegister = async () => {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, nickname }),
    });
    const data = await res.json();
    console.log("Register:", data);
  };


  const handleLogin = async () => {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    console.log("Login:", data);
    if (data.access_token) setToken(data.access_token);
  };


  const getResources = async () => {
    const res = await fetch(`${API_URL}/resources`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setResources(data);
  };

  useEffect(() => {
    if (token) getResources();
  }, [token]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Booking System</h1>
      <form className="main-form">
        <input placeholder="Nickname" value={nickname} onChange={(e) => setNickname(e.target.value)} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={handleRegister}>Register</button>
        <button onClick={handleLogin}>Login</button>
      </form>

      <h2>Resources</h2>
      <ul>
        {resources.map((res) => (
          <li key={res.id}>{res.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
