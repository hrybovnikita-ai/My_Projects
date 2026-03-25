const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = 8000;
const SECRET_KEY = "my_secret";


app.use(express.json());


const user = { id: 1, username: "admin", password: "1234" };


app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === user.username && password === user.password) {
    const token = jwt.sign(
      { id: user.id, username: user.username },
      SECRET_KEY,
      { expiresIn: "1h" }
    );
    res.json({ status: "ok", token });
  } else {
    res.status(401).json({ status: "error", message: "Invalid credentials" });
  }
});


app.post("/send", (req, res) => {
  const data = req.body;
  console.log("Received JSON:", data);
  res.json({ status: "success", received: data });
});


app.get("/profile", (req, res) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    res.json({ message: "Welcome to your profile", user: decoded });
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
});


app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "Nikita" },
    { id: 2, name: "Alice" }
  ];
  res.json(users);
});


app.get("/", (req, res) => res.send("Server is running!"));
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
