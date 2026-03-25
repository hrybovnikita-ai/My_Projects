const express = require("express");
const sequelize = require("./database");
const Video = require("./models/Video");

const app = express();
app.use(express.json());


sequelize.sync().then(() => {
  console.log("SQLite database connected!");
});

app.get('/', (req, res) => {
  res.send('<h1>Welcome to Video Streaming Platform</h1><p>Use /videos to see videos</p>');
});

app.get("/videos", async (req, res) => {
  const videos = await Video.findAll();
  res.json(videos);
});

app.post("/videos", async (req, res) => {
  const { title, description, url } = req.body;
  const video = await Video.create({ title, description, url });
  res.json(video);
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));