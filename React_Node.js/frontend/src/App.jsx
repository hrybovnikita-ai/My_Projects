import { useEffect, useState } from "react";
import "./App.css";
import Welcome from "./Welcome";
import Footer from "./Footer";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = event => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      return;
    }

    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return <Welcome name={name} />;
  }

  if (showFooter) {
    return <Footer />;
  }
  return (
    <div>
      <h1 className="h1">Welcome</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, magni odit! Dolore alias ipsum laboriosam, necessitatibus soluta quam nam quia rem labore consequuntur ullam totam. Error cum laboriosam quisquam natus.</p>
      <h2>Users</h2>
      {users.map((user, index) => (  
        <div key={index} className="back">
          <p>Name: {user.name}</p>  
          <p>Age: {user.age}</p>
          <p>Salary: {user.salary}</p>
        </div>
      ))}

      <div className="login">
        <form className="login-form" onSubmit={handleSubmit}>
          <h3 className="h3">Login</h3>
           <div>
            <label>
              <input
                type="text"
                placeholder="Name"
                required
                value={name}
                onChange={event => setName(event.target.value)}
              />
            </label>
           </div>
           <div>
            <label>
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={event => setEmail(event.target.value)}
              />
            </label>
           </div>
           <div>
            <label>
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={event => setPassword(event.target.value)}
              />
            </label>
           </div>
           <div>
            <button type="submit" className="btn">Send</button>
           </div>
        </form>
      </div>

      <button  className="btn-footer"  onClick={() => setShowFooter(true)}>Go to Footer</button>
    </div>
  );
}

export default App;