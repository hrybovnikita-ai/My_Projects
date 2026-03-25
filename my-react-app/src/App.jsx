import React from "react"; 
import { useState } from "react";
import Footer from "./Footer/Footer";
import "./App.css"; 

function App() {
  const [name, setName] = useState(""); 
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (name === "" || email === "" || password === "") {
      alert("Please enter your data!");
    } else {
      alert("Thank you!");
    } 
  };

  return (
    <div>
      <h1>Welcome!</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio, iste nisi. Ab possimus dignissimos, placeat adipisci at doloremque vel explicabo molestias laboriosam, repudiandae odit id. Aliquid necessitatibus sit repellendus ipsa.</p>

      <section className="main-section">
        <div className="card">
          <h2>Projects</h2>
          <p>We make websites and make software engineering</p>
          <button type="submit" className="project-btn">See more</button>
        </div>
      </section>

      <section className="ai">
      <div className="card">
          <h2>Ai</h2>
          <p>AI he's a  new friend he solve many problems for you</p>
          <button type="submit" className="ai-btn">See more</button>
      </div>
      </section>

      <section className="website">
      <div className="card">
          <h2>Websites</h2>
          <p>We see a beutiful websites but his make webdevelopers, software engineeering and web designer</p>
          <button type="submit" className="website-btn">See more</button>
      </div>
      </section>

      <main className="main-main">
        <div>
          <h3>See you new technolodges with build ai</h3>
          <section className="section-ai">
            <div>
              <img className="ai-image" src="https://alphatarget.com/wp-content/uploads/2024/05/artificial-intelligence-1.jpg" alt="ai"/>
            </div>
            <p className="p">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint repudiandae pariatur modi quis et voluptatum soluta delectus tenetur illo asperiores repellendus officiis nulla commodi, consectetur nesciunt, sapiente possimus aspernatur dolorum!</p>
          </section>
        </div>
      </main>

      <div>
        <p>We have good messages if you log in or sign up</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <div>
              <label>
                <input type="text"
                 placeholder="Name"
                 value={name} 
                 onChange={(e => setName(e.target.value))} 
                 required />
              </label>
            </div>
            <div>
              <label>
                <input 
                type="email"
                placeholder="Email"
                value={email} 
                onChange={(e => setEmail(e.target.value))}
                required />
              </label>
            </div>
            <div>
              <label>
                <input 
                type="password"
                 value={password} 
                 onChange={e => setPassword(e.target.value)} 
                 placeholder="Password" 
                 required />
              </label>
            </div>

            <div>
              <button className="btn" type="submit">Log in</button>
            </div>
          </form>

          <div className="links">
            <p>If you have account log in with networks</p>
            <a>Google</a>
            <a>Apple</a>
            <a>Microsoft</a>
            <a>FaceBook</a>
          </div>
        </div>

      <Footer />

    </div>
  )
}

export default App;