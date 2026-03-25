import react from "react";
import telegramIcon from "./img/telegram-white-icon-jng";
import "./App.css"; 

function App() {
  return (
    <div>
      <h1>Welcome</h1>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem, aut nam fuga impedit eaque corrupti officiis dignissimos adipisci nobis tempora ratione consequatur ea porro consequuntur molestiae ipsum voluptatibus. Fugit, necessitatibus.</p>

      <div className="main-div">
        <p>We company AI</p>
      </div>


      <main className="main-main">
        <p>You will see new technolodges in 2026 y.</p>

        <div>
          <img  src="https://itchronicles.com/wp-content/uploads/2020/11/where-is-ai-used-1024x683.jpg" className="ai"/>
        </div>
        
        <div className="container">
        <div className="background"> 
          <p>Features:</p>
          <p>We make super website who help new users get new news</p>
        </div>

        <div className="price"> 
          <p>Prices: </p>
          <p>We make super website who help new users get new news</p>
        </div>
        </div>
        
      </main>





      <footer className="main-footer">
        <h2>Contacts:</h2>
       <img src={telegramIcon} alt="Telegram"/>


        <div className="phone">
          <img src="./img"/>
        </div>
      </footer>
    </div>
  )
}

export default App;