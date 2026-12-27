const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Le nom est obligatoire'], trim: true },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Format d'email invalide"]
    },
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire'],
      minlength: [6, 'Le mot de passe doit contenir au moins 6 caracteres']
    },
    role: {
      type: String,
      enum: { values: ['membre', 'admin'], message: "{VALUE} n'est pas un role autorise" },
      default: 'membre'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
