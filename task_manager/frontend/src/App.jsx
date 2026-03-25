import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState(""); 
  const [users, setUsers] = useState([]);
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]); 

  useEffect(() => {
    fetch("http://localhost:3000/getusers")
      .then(res => res.json()) 
      .then(data => setUsers(data)) 
      .catch(err => console.error(err));
    fetch("http://localhost:3000/gettasks")
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error(err));
  }, []);

  const handleddUser = () => {
    fetch("http://localhost:3000/adduser", {
      method: "POST", 
      headers: { "Content-Type": "application/json"}, 
      body: JSON.stringify({ name })
    })
    .then(res => res.json()) 
    .then(data => {
      if (data.success) {
        setUsers(data.users); 
        setName(""); 
      } else {
        alert(data.message);
      }
    });
  };

  const handleAddTask = () => {
    if (!text.trim()) return;
    fetch("http://localhost:3000/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setTasks(data.tasks);
          setText("");
        } else {
          alert(data.message);
        }
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <header className="main-header">
        <h1>Task Manager</h1>
        <p>Add this text</p>

        <input 
          placeholder="Name" 
          value={name} 
          onChange={e => setName(e.target.value)}
        />
        <button onClick={handleddUser}>Add User</button>

        <h2>List Users:</h2>
        <ul>
          {users.map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      </header>

      <form className="main-form">
        <input 
          placeholder="Text" 
          value={text} 
          onChange={(e) => setText(e.target.value)}
        />
        <button type="button" onClick={handleAddTask}>Add</button>
        <h2>Tasks:</h2>
        <ul>
          {tasks.map(task => (
            <li key={task.id}>{task.text}</li>
          ))}
        </ul>
      </form>
    </div>
  )
}

export default App;
