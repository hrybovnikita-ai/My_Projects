const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());


app.get("/", (req, res) => {
  res.send("Welcome! User!");
});


app.get("/about", (req, res) => {
  res.send("We help people find IT jobs or work in IT companies");
});


app.get("/api/data", (req, res) => {
  res.json({
    success: true,
    message: "Here is your data",
    users: [
      { id: 1, name: "Jack", age: 22, role: "Frontend Developer" },
      { id: 2, name: "Tom", age: 23, role: "Backend Developer" },
      { id: 3, name: "Sara", age: 25, role: "UI/UX Designer" },
    ],
  });
});


const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
