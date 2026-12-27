const CarteMembre = require('../models/carteMembreModel');
const handleError = require('../utils/handleError');

const getMyCarte = async (req, res) => {
  try {
    const carte = await CarteMembre.findOne({ user: req.user._id }).populate('user', 'name email role');
    if (!carte) {
      return res.status(404).json({ message: "Vous n'avez pas encore de carte de membre" });
    }
    res.status(200).json(carte);
  } catch (err) {
    handleError(res, err);
  }
};

const createCarte = async (req, res) => {
  try {
    const exists = await CarteMembre.findOne({ user: req.user._id });
    if (exists) {
      return res.status(409).json({ message: 'Vous avez deja une carte de membre' });
    }
    const { telephone, filiere } = req.body;
    const numero = 'CLUB-' + req.user._id.toString().slice(-6).toUpperCase();

    const carte = await CarteMembre.create({ user: req.user._id, numero, telephone, filiere });
    const populated = await carte.populate('user', 'name email role');
    res.status(201).json(populated);
  } catch (err) {
    handleError(res, err);
  }
};

const updateMyCarte = async (req, res) => {
  try {
    const { telephone, filiere } = req.body;
    const carte = await CarteMembre.findOneAndUpdate(
      { user: req.user._id },
      { telephone, filiere },
      { new: true, runValidators: true }
    ).populate('user', 'name email role');
    if (!carte) {
      return res.status(404).json({ message: 'Carte introuvable' });
    }
    res.status(200).json(carte);
  } catch (err) {
    handleError(res, err);
  }
};

const getAllCartes = async (req, res) => {
  try {
    const cartes = await CarteMembre.find().populate('user', 'name email role');
    res.status(200).json(cartes);
  } catch (err) {
    handleError(res, err);
  }
};

module.exports = { getMyCarte, createCarte, updateMyCarte, getAllCartes };
