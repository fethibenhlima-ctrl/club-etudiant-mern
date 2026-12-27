const Atelier = require('../models/atelierModel');
const Evenement = require('../models/evenementModel');
const handleError = require('../utils/handleError');


const getAteliers = async (req, res) => {
  try {
    const filtre = {};
    if (req.query.evenement) {
      filtre.evenement = req.query.evenement;
    }
    const ateliers = await Atelier.find(filtre).populate('evenement', 'titre date');
    res.status(200).json(ateliers);
  } catch (err) {
    handleError(res, err);
  }
};

const createAtelier = async (req, res) => {
  try {
    const { titre, animateur, duree, evenement } = req.body;
    if (!titre || !animateur || !evenement) {
      return res.status(400).json({ message: 'titre, animateur et evenement sont obligatoires' });
    }
    
    const parent = await Evenement.findById(evenement);
    if (!parent) {
      return res.status(404).json({ message: 'Evenement introuvable' });
    }
    const atelier = await Atelier.create({ titre, animateur, duree, evenement });
    res.status(201).json(atelier);
  } catch (err) {
    handleError(res, err);
  }
};


const updateAtelier = async (req, res) => {
  try {
    const { titre, animateur, duree } = req.body;
    const atelier = await Atelier.findByIdAndUpdate(
      req.params.id,
      { titre, animateur, duree },
      { new: true, runValidators: true }
    );
    if (!atelier) {
      return res.status(404).json({ message: 'Atelier introuvable' });
    }
    res.status(200).json(atelier);
  } catch (err) {
    handleError(res, err);
  }
};

const deleteAtelier = async (req, res) => {
  try {
    const atelier = await Atelier.findByIdAndDelete(req.params.id);
    if (!atelier) {
      return res.status(404).json({ message: 'Atelier introuvable' });
    }
    res.status(200).json({ message: 'Atelier supprime', id: req.params.id });
  } catch (err) {
    handleError(res, err);
  }
};

module.exports = { getAteliers, createAtelier, updateAtelier, deleteAtelier };
