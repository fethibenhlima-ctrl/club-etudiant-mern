const Evenement = require('../models/evenementModel');
const Atelier = require('../models/atelierModel');
const Avis = require('../models/avisModel');
const handleError = require('../utils/handleError');

const getAllEvenements = async (req, res) => {
  try {
    const { search } = req.query;
    const filtre = {};
    if (search) {
      filtre.titre = { $regex: search, $options: 'i' };
    }
    const evenements = await Evenement.find(filtre)
      .populate('participants', 'name email')
      .populate('createur', 'name')
      .sort({ date: 1 });
    res.status(200).json(evenements);
  } catch (err) {
    handleError(res, err);
  }
};

const getMesEvenements = async (req, res) => {
  try {
    const evenements = await Evenement.find({ participants: req.user._id }).sort({ date: 1 });
    res.status(200).json(evenements);
  } catch (err) {
    handleError(res, err);
  }
};

const getEvenementById = async (req, res) => {
  try {
    const evenement = await Evenement.findById(req.params.id)
      .populate('participants', 'name email')
      .populate('createur', 'name');
    if (!evenement) {
      return res.status(404).json({ message: 'Evenement introuvable' });
    }
    res.status(200).json(evenement);
  } catch (err) {
    handleError(res, err);
  }
};

const createEvenement = async (req, res) => {
  try {
    const { titre, description, date, lieu, placesMax } = req.body;
    if (!titre || !description || !date || !lieu) {
      return res.status(400).json({ message: 'titre, description, date et lieu sont obligatoires' });
    }
    const evenement = await Evenement.create({
      titre,
      description,
      date,
      lieu,
      placesMax,
      createur: req.user._id
    });
    res.status(201).json(evenement);
  } catch (err) {
    handleError(res, err);
  }
};

const updateEvenement = async (req, res) => {
  try {
    const { titre, description, date, lieu, placesMax } = req.body;
    const evenement = await Evenement.findByIdAndUpdate(
      req.params.id,
      { titre, description, date, lieu, placesMax },
      { new: true, runValidators: true }
    );
    if (!evenement) {
      return res.status(404).json({ message: 'Evenement introuvable' });
    }
    res.status(200).json(evenement);
  } catch (err) {
    handleError(res, err);
  }
};

const deleteEvenement = async (req, res) => {
  try {
    const evenement = await Evenement.findByIdAndDelete(req.params.id);
    if (!evenement) {
      return res.status(404).json({ message: 'Evenement introuvable' });
    }
    await Atelier.deleteMany({ evenement: req.params.id });
    await Avis.deleteMany({ evenement: req.params.id });
    res.status(200).json({ message: 'Evenement supprime', id: req.params.id });
  } catch (err) {
    handleError(res, err);
  }
};

const inscrire = async (req, res) => {
  try {
    const evenement = await Evenement.findById(req.params.id);
    if (!evenement) {
      return res.status(404).json({ message: 'Evenement introuvable' });
    }
    const dejaInscrit = evenement.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );
    if (dejaInscrit) {
      return res.status(409).json({ message: 'Vous etes deja inscrit' });
    }
    if (evenement.participants.length >= evenement.placesMax) {
      return res.status(400).json({ message: 'Evenement complet' });
    }
    evenement.participants.push(req.user._id);
    await evenement.save();
    const populated = await evenement.populate('participants', 'name email');
    res.status(200).json(populated);
  } catch (err) {
    handleError(res, err);
  }
};

const desinscrire = async (req, res) => {
  try {
    const evenement = await Evenement.findById(req.params.id);
    if (!evenement) {
      return res.status(404).json({ message: 'Evenement introuvable' });
    }
    evenement.participants = evenement.participants.filter(
      (p) => p.toString() !== req.user._id.toString()
    );
    await evenement.save();
    const populated = await evenement.populate('participants', 'name email');
    res.status(200).json(populated);
  } catch (err) {
    handleError(res, err);
  }
};

module.exports = {
  getAllEvenements,
  getMesEvenements,
  getEvenementById,
  createEvenement,
  updateEvenement,
  deleteEvenement,
  inscrire,
  desinscrire
};
