import React, { useState } from "react";
import "./App.css"; 

function App() {
  const [username, setUsername] = useState("");
  const [token, setToken] = useState("");
  const [apiResponse, setApiResponse] = useState("No data yet...");

  const API_URL = "http://localhost:5000";

 
  const handleLogin = async () => {
    if (!username) return alert("Please enter a username");

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username }),
      });

      const data = await response.json();

      if (data.accessToken) {
        setToken(data.accessToken);
        setApiResponse(`Login Successful!\nToken: ${data.accessToken}`);
      } else {
        setApiResponse("Login Failed: " + JSON.stringify(data));
      }
    } catch (error) {
      setApiResponse("Error: " + error.message);
    }
  };


  const fetchUsers = async () => {
    if (!token) return alert("You must login first!");

    try {
      const response = await fetch(`${API_URL}/users`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      });
      const data = await response.json();
      setApiResponse(JSON.stringify(data, null, 2)); 
    } catch (error) {
      setApiResponse("Error: " + error.message);
    }
  };


  const sendData = async () => {
    const sampleData = { item: "React Logic", status: "Active" };
    try {
      const response = await fetch(`${API_URL}/data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sampleData),
      });
      const data = await response.json();
      setApiResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      setApiResponse("Error: " + error.message);
    }
  };


  const fetchExplain = async () => {
    try {
      const response = await fetch(`${API_URL}/explaine`);
      const data = await response.json();
      setApiResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      setApiResponse("Error: " + error.message);
    }
  };

  return (
    <div className="App">
      <h1>React Frontend for Node API</h1>

      <div className="card">
        <h3>1. Login</h3>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
        
      
        {token ? (
          <p style={{ color: "green", fontWeight: "bold" }}>Token Received ✅</p>
        ) : (
          <p style={{ color: "red" }}>No Token yet </p>
        )}
      </div>

  
      <div className="card">
        <h3>2. Actions</h3>
        <button onClick={fetchUsers}>Get Users (Protected)</button>
        <button onClick={sendData}>Send Data</button>
        <button onClick={fetchExplain}>Get Explanation</button>
      </div>


      <div className="output-box">
        <h3>Server Response:</h3>
        <pre>{apiResponse}</pre>
      </div>
    </div>
  );
}

export default App;