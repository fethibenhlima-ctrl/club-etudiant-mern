import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api, { getErrorMessage } from '../services/api';
import EvenementCard from '../components/EvenementCard';
import Message from '../components/Message';

export default function MonEspace() {
  const user = useSelector((state) => state.auth.user);

  const [carte, setCarte] = useState(null);
  const [mesEvenements, setMesEvenements] = useState([]);
  const [form, setForm] = useState({ telephone: '', filiere: '' });
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const resEv = await api.get('/evenements/mes-evenements');
        setMesEvenements(resEv.data);

        try {
          const resCarte = await api.get('/cartes/me');
          setCarte(resCarte.data);
          setForm({ telephone: resCarte.data.telephone || '', filiere: resCarte.data.filiere || '' });
        } catch (err) {
          if (err.response?.status !== 404) throw err;
        }
      } catch (err) {
        setErreur(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      setSucces('');
      const res = carte ? await api.put('/cartes/me', form) : await api.post('/cartes', form);
      setCarte(res.data);
      setSucces(carte ? 'Carte mise a jour' : 'Carte de membre creee !');
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Mon espace - {user.name}</h2>
      <Message>{erreur}</Message>
      <Message type="success">{succes}</Message>

      <div className="card">
        <h3>Ma carte de membre</h3>
        {carte ? (
          <div className="member-card">
            <p><strong>Numero :</strong> {carte.numero}</p>
            <p><strong>Nom :</strong> {carte.user?.name}</p>
            <p><strong>Email :</strong> {carte.user?.email}</p>
            <p><strong>Adhesion :</strong> {new Date(carte.dateAdhesion).toLocaleDateString('fr-FR')}</p>
          </div>
        ) : (
          <p className="muted">Vous n'avez pas encore de carte. Remplissez le formulaire :</p>
        )}

        <form className="inline-form" onSubmit={handleSubmit}>
          <input
            name="telephone"
            placeholder="Telephone (8 chiffres)"
            value={form.telephone}
            onChange={handleChange}
          />
          <input name="filiere" placeholder="Filiere" value={form.filiere} onChange={handleChange} />
          <button className="btn" type="submit">{carte ? 'Mettre a jour' : 'Creer ma carte'}</button>
        </form>
      </div>

      <h3>Mes evenements ({mesEvenements.length})</h3>
      {mesEvenements.length === 0 ? (
        <p className="muted">Vous n'etes inscrit a aucun evenement.</p>
      ) : (
        <div className="card-grid">
          {mesEvenements.map((ev) => (
            <EvenementCard key={ev._id} evenement={ev} />
          ))}
        </div>
      )}
    </div>
  );
}
