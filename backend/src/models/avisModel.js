const mongoose = require('mongoose');

const avisSchema = new mongoose.Schema(
  {
    note: {
      type: Number,
      required: [true, 'La note est obligatoire'],
      min: [1, 'Note minimale 1'],
      max: [5, 'Note maximale 5']
    },
    commentaire: { type: String, maxlength: [300, '300 caracteres maximum'] },
    auteur: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    evenement: { type: mongoose.Schema.Types.ObjectId, ref: 'Evenement', required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Avis', avisSchema);
