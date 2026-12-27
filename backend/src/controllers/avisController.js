const Avis = require('../models/avisModel');
const Evenement = require('../models/evenementModel');
const handleError = require('../utils/handleError');

const getAvis = async (req, res) => {
  try {
    const filtre = {};
    if (req.query.evenement) {
      filtre.evenement = req.query.evenement;
    }
    const avis = await Avis.find(filtre)
      .populate('auteur', 'name')
      .populate('evenement', 'titre')
      .sort({ createdAt: -1 });
    res.status(200).json(avis);
  } catch (err) {
    handleError(res, err);
  }
};

const createAvis = async (req, res) => {
  try {
    const { note, commentaire, evenement } = req.body;
    if (!note || !evenement) {
      return res.status(400).json({ message: 'La note et l\'evenement sont obligatoires' });
    }
    const event = await Evenement.findById(evenement);
    if (!event) {
      return res.status(404).json({ message: 'Evenement introuvable' });
    }
    const participe = event.participants.some((p) => p.toString() === req.user._id.toString());
    if (!participe) {
      return res.status(403).json({ message: 'Inscrivez-vous a l\'evenement pour donner un avis' });
    }
    const avis = await Avis.create({ note, commentaire, evenement, auteur: req.user._id });
    const populated = await avis.populate('auteur', 'name');
    res.status(201).json(populated);
  } catch (err) {
    handleError(res, err);
  }
};

const deleteAvis = async (req, res) => {
  try {
    const avis = await Avis.findById(req.params.id);
    if (!avis) {
      return res.status(404).json({ message: 'Avis introuvable' });
    }
    const estAuteur = avis.auteur.toString() === req.user._id.toString();
    if (!estAuteur && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Vous ne pouvez supprimer que vos propres avis' });
    }
    await Avis.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Avis supprime', id: req.params.id });
  } catch (err) {
    handleError(res, err);
  }
};

module.exports = { getAvis, createAvis, deleteAvis };
