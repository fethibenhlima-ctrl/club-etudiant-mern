const User = require('../models/userModel');
const CarteMembre = require('../models/carteMembreModel');
const Evenement = require('../models/evenementModel');
const Avis = require('../models/avisModel');
const handleError = require('../utils/handleError');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    handleError(res, err);
  }
};

const updateRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!['admin', 'membre'].includes(role)) {
      return res.status(400).json({ message: 'Role invalide' });
    }
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable' });
    }
    res.status(200).json(user);
  } catch (err) {
    handleError(res, err);
  }
};

const deleteUser = async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'Vous ne pouvez pas supprimer votre propre compte' });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable' });
    }
    await CarteMembre.deleteOne({ user: user._id });
    await Avis.deleteMany({ auteur: user._id });
    await Evenement.updateMany({}, { $pull: { participants: user._id } });

    res.status(200).json({ message: 'Utilisateur supprime', id: req.params.id });
  } catch (err) {
    handleError(res, err);
  }
};

module.exports = { getAllUsers, updateRole, deleteUser };
