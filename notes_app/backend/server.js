const express = require("express"); 
const CORS = require("express"); 

const PORT = 3000;

const app = express(); 

app.use(CORS()); 

app.get("/", (req, res) => {
    res.send("Welcome!")
});


app.get("/users", (req, res) => {
    const users = [
        {name: "Alice", age: 22, city: "New-York"}, 
        {name: "Jack", age: 23, city: "London"}, 
        {name: "Tom", age: 24, city: "Berlin"}, 
    ]

    res.json(users);
});



app.listen(PORT, () => {
    console.log('Server is running on http://localhost:3000');
});