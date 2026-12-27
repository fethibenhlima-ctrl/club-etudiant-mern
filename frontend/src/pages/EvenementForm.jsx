import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import Message from '../components/Message';

export default function EvenementForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const modeEdition = Boolean(id);

  const [form, setForm] = useState({
    titre: '',
    description: '',
    date: '',
    lieu: '',
    placesMax: 50
  });
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (!modeEdition) return;
    async function fetchEvenement() {
      try {
        const res = await api.get(`/evenements/${id}`);
        const ev = res.data;
        setForm({
          titre: ev.titre,
          description: ev.description,
          date: ev.date.slice(0, 10),
          lieu: ev.lieu,
          placesMax: ev.placesMax
        });
      } catch (err) {
        setErreur(getErrorMessage(err));
      }
    }
    fetchEvenement();
  }, [id, modeEdition]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      if (modeEdition) {
        await api.put(`/evenements/${id}`, form);
        navigate(`/evenements/${id}`);
      } else {
        const res = await api.post('/evenements', form);
        navigate(`/evenements/${res.data._id}`);
      }
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{modeEdition ? "Modifier l'evenement" : 'Nouvel evenement'}</h2>
      <Message>{erreur}</Message>

      <label>Titre</label>
      <input name="titre" value={form.titre} onChange={handleChange} required />

      <label>Description</label>
      <textarea name="description" rows="4" value={form.description} onChange={handleChange} required />

      <label>Date</label>
      <input name="date" type="date" value={form.date} onChange={handleChange} required />

      <label>Lieu</label>
      <input name="lieu" value={form.lieu} onChange={handleChange} required />

      <label>Nombre de places</label>
      <input name="placesMax" type="number" min="1" value={form.placesMax} onChange={handleChange} />

      <button className="btn" type="submit">{modeEdition ? 'Enregistrer' : 'Creer'}</button>
    </form>
  );
}
