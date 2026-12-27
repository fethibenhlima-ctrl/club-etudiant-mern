const mongoose = require('mongoose');

const carteMembreSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    numero: { type: String, required: true, unique: true },
    telephone: { type: String, match: [/^\d{8}$/, 'Numero de 8 chiffres requis'] },
    filiere: { type: String, trim: true },
    dateAdhesion: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model('CarteMembre', carteMembreSchema);
