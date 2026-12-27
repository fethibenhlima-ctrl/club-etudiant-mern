const mongoose = require('mongoose');

const atelierSchema = new mongoose.Schema(
  {
    titre: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    animateur: { type: String, required: [true, "L'animateur est obligatoire"] },
    duree: { type: Number, default: 60, min: [15, 'Duree minimale 15 minutes'] },
    evenement: { type: mongoose.Schema.Types.ObjectId, ref: 'Evenement', required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Atelier', atelierSchema);
