const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', 'backend', '.env') });

const { sequelize } = require('../backend/src/config/db');
const User = require('../backend/src/models/User');
const Video = require('../backend/src/models/Video');
const Comment = require('../backend/src/models/Comment');

User.hasMany(Video, { foreignKey: 'userId' });
Video.belongsTo(User, { as: 'User', foreignKey: 'userId' });
User.hasMany(Comment, { foreignKey: 'userId' });
Comment.belongsTo(User, { as: 'User', foreignKey: 'userId' });
Video.hasMany(Comment, { foreignKey: 'videoId' });
Comment.belongsTo(Video, { foreignKey: 'videoId' });

async function seed() {
  await sequelize.sync({ force: true });
  const user = await User.create({
    name: 'Test User',
    email: 'test@test.com',
    password: 'password123',
  });
  const video = await Video.create({
    title: 'Demo Video',
    description: 'Sample video',
    videoUrl: 'http://localhost:5000/uploads/demo.mp4',
    userId: user.id,
  });
  await Comment.create({
    text: 'Great video!',
    videoId: video.id,
    userId: user.id,
  });
  console.log('Seed done');
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
