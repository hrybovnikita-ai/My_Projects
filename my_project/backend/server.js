const express = require("express");
const cors = require("cors"); 
const { json } = require("node:stream/consumers");

const app = express();
app.use(cors());
app.use(json());

app.get("/", (req, res) => {
    res.send("Welcome!");
});

app.get("/users", (req, res) => {
    res.json([
        { id: 1, name: "Nikita", email: "nikita@gmail.com", age: 17, password: "1234"}, 
        { id: 2, name: "Artem", email: "artem@gmail.com", age: 16 , password: "5678"}, 
        { id: 3, name: "Vova", email: "vova@gmail.com", age: 16, password: "123123"}
    ]);
});

app.listen(3000, () => console.log("Server started on port 3000"));
