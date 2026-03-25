import React from "react";
import "./App.css";

function App() {
  const handleClick = () => {
    alert("You click me!");
  };

  const handleSubmit = (e) => {
    if(!name || !email || !password) {
      alert("Write your data!"); 
      return;
    }

    alert("Success! Data is full complate!");
  }

  

  return (
    <div>
      <h1>LOGIN</h1>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat ipsam dolorum sunt maiores architecto earum inventore tenetur vel qui, quasi doloremque alias voluptas illum consequatur, laudantium culpa labore hic unde.</p>

      <form className="main-form">
        <input type="text" placeholder="Username" required/>
        <input type="password" placeholder="Password" required/>
        
        <button onClick={handleClick}>Click me</button>

        <p><b>Login</b> with Others</p>

      </form>


    <footer className="main-footer">
    <p>Login with: <a>Google</a></p>
    <p>Login with: <a>FaceBook</a></p>

    <img src="./img.react.svg"  alt="google"/>
    </footer>
     
    </div>

  
  )
}


export default App;