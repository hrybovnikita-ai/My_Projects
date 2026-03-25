const express = require("express");
const CORS = require("cors");

const app = express();

const PORT = 3000;

app.use(CORS());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome!");
});

app.get("/about", (req, res) => {
    res.send("We make projects for you please subscribe by channel.");
});

app.get("/users", (req, res) => {
    const users = [
        { name: "Mike", age: 22, salary: 20000}, 
        { name: "Tim", age: 23, salary: 30000}, 
        { name: "Tom", age: 24, salary: 40000}
    ];
    res.json(users);
});


app.listen(PORT, () => {
    console.log('Server is running on http://localhost:3000');
});