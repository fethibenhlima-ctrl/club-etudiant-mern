const mongoose = require('mongoose');

const evenementSchema = new mongoose.Schema(
  {
    titre: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    description: { type: String, required: [true, 'La description est obligatoire'] },
    date: { type: Date, required: [true, 'La date est obligatoire'] },
    lieu: { type: String, required: [true, 'Le lieu est obligatoire'] },
    placesMax: { type: Number, default: 50, min: [1, 'Au moins 1 place'] },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createur: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Evenement', evenementSchema);
