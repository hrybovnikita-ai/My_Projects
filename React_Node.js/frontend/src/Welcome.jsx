import "./App.css";
import { useState } from "react";
import Footer from "./Footer";

function Welcome({ name }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Welcome, {name}!</h1>
      <p>Your data has been sent successfully.</p>


      <main className="main-main">
         <p>We make projects and new technolodges</p>
         <button onClick={() => setCount(count + 1)}>Count: {count}</button>

         <button onClick={() => setCount(count - 1)}>Count: {count}</button>
      </main>

      <section className="hero-section">
         <div className="ocean">
          <img src="https://www.greenpeace.org/static/planet4-aotearoa-stateless/2023/11/07eba586-gp1t6j5o_web_size.jpg" alt="ocean"/>
         </div>
         <div className="forest">
         <img src="https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/15b27b14-3190-5a19-95dd-d788020967d8/1fa633ed-91b2-50e3-bcb2-655cf1990b31.jpg" alt="forest"/>
         </div>
      </section>


      <div className="main-div">
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore incidunt ullam blanditiis et quae neque soluta quisquam ab autem esse deserunt eos est porro, obcaecati laborum iste numquam? Alias, voluptate.</p>

        <img  className="gold-dragon" src="https://www.dndbeyond.com/avatars/thumbnails/47138/564/1000/1000/638741963701519799.png" alt="gold-dragon"/>
      </div>

      <Footer />
      <p>We make see photos our website</p>
    </div>
  );
}

export default Welcome;

