const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/userModel');

dotenv.config();

const ADMIN = {
  name: 'Admin Club',
  email: process.env.ADMIN_EMAIL || 'admin@club.tn',
  password: process.env.ADMIN_PASSWORD || 'admin123'
};

(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);

    const exists = await User.findOne({ email: ADMIN.email });
    if (exists) {
      console.log('Admin deja present :', ADMIN.email);
    } else {
      const hashed = await bcrypt.hash(ADMIN.password, 10);
      await User.create({ name: ADMIN.name, email: ADMIN.email, password: hashed, role: 'admin' });
      console.log('Admin cree :', ADMIN.email, '/', ADMIN.password);
    }
  } catch (err) {
    console.error('Erreur seed :', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();
