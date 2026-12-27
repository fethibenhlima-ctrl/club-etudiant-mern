const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const carteRoutes = require('./routes/carteRoutes');
const evenementRoutes = require('./routes/evenementRoutes');
const atelierRoutes = require('./routes/atelierRoutes');
const avisRoutes = require('./routes/avisRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API du Club Etudiant - OK' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/cartes', carteRoutes);
app.use('/api/evenements', evenementRoutes);
app.use('/api/ateliers', atelierRoutes);
app.use('/api/avis', avisRoutes);

(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Serveur en ecoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Erreur de demarrage :', err.message);
    process.exit(1);
  }
})();
