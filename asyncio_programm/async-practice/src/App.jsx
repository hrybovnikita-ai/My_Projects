import React from "react"; 
import ReactDOM from "react-dom/client"; 
import App, { Main } from "./App";


function App({ name }) {
   return <h1>User: {name}</h1>;
}


function Main({ age }) {
  return <h2>User Age: {age}</h2>
}


function Country({ country }) {
  return <h3>User Country: {country}</h3>
}


export default App;
export { Main, App, Country };