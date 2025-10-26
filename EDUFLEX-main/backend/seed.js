// seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/mern_lms';

async function main() {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB');

  // wipe users only (safe for dev)
  await User.deleteMany({});
  console.log('Cleared users');

  const pw = await bcrypt.hash('password123', 10);

  const admin = new User({
    name: 'Admin User',
    email: 'admin@example.com',
    phone: '9999999999',
    role: 'admin',
    password: pw
  });

  const teacher = new User({
    name: 'Prof. Sharma',
    email: 'teacher@example.com',
    phone: '8888888888',
    role: 'teacher',
    password: pw
  });

  const student = new User({
    name: 'Aditya Choudhary',
    email: 'student@example.com',
    phone: '7777777777',
    role: 'student',
    password: pw,
    studentId: 'CE2022001',
    joinedAt: new Date('2022-08-15')
  });

  await admin.save();
  await teacher.save();
  await student.save();

  console.log('Seeded users:');
  console.log({ admin: 'admin@example.com / password123', teacher: 'teacher@example.com / password123', student: 'student@example.com / password123' });

  process.exit(0);
}

main().catch(err => { console.error(err); process.exit(1); });
