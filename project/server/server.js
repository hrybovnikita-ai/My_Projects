const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send('My server is running!');
});

app.post('/api/features', (req, res) => {
  const { icon, title, desc } = req.body;
  const newFeature = {
    id: features.length + 1,
    icon,
    title,
    desc
  };
  features.push(newFeature);
  res.status(201).json(newFeature);
});


const users = [
  { 
    id: 1, 
    username: 'testuser', 
    email: 'test@example.com', 
    password: 'password123' 
  }
];

const features = [
  { id: 1, icon: '🚀', title: 'Lightning Fast', desc: 'Our platform is optimized for speed.' },
  { id: 2, icon: '🛡️', title: 'Secure Data', desc: 'We implement top-tier encryption.' },
  { id: 3, icon: '📱', title: 'Fully Responsive', desc: 'Adapts perfectly to any device.' },
  { id: 4, icon: '⚙️', title: 'Customizable', desc: 'Tailor the layout exactly to your preferences.' },
  { id: 5, icon: 'Fire', title: 'FireBoll', desc: 'Lorem isipsum jflvhfdlbjhebhehberjkhblesrhbvldsfhb;les.' }
];

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    res.status(200).json({ 
      success: true, 
      user: { id: user.id, username: user.username, email: user.email } 
    });
  } else {
    res.status(401).json({ 
      success: false, 
      message: 'Invalid email or password' 
    });
  }
});

app.get('/api/features', (req, res) => {
  res.status(200).json(features);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});