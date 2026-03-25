import { useEffect, useState } from "react";
import "./App.css";
import { data } from "react-router-dom";
import { json } from "node:stream/consumers";

function App() {
  const [task1, setTask1] = useState("");
  const [task2, setTask2] = useState("");
  const [task3, setTask3] = useState("");

  useEffect(() => {
    fetch('http://localhost:3000/users') 
      .then((res) => res.json())        
      .then((data) => {
        console.log("Welcome!:", data);
      })                                 
      .catch((err) => {
        console.log("Error:", err);
      });
  }, []);

  const handleClick = () => {
    if (task1 === "" || task2 === "" || task3 === "") {
      alert("Please Enter your tasks.");
    } else {
      alert("Tasks is full complete!");
    }
  };

  return (
    <div>
      <h1 className="h1">ToDo-List</h1>

      <div className="input-list">
        <form className="todo-form" onSubmit={(e) => e.preventDefault()}>
          <label>
            <div>
              <input
                type="text"
                placeholder="Add Task"
                value={task1}
                onChange={(e) => setTask1(e.target.value)}
                required
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Send Task"
                value={task2}
                onChange={(e) => setTask2(e.target.value)}
                required
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Show Task"
                value={task3}
                onChange={(e) => setTask3(e.target.value)}
                required
              />
            </div>
          </label>
        </form>
        <div>
          <button type="button" className="send-btn" onClick={handleClick}>
            Send
          </button>
        </div>
      </div>
    </div>
  )
}

export default App;