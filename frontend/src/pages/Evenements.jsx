import React, { useState, useEffect } from 'react';
import api, { getErrorMessage } from '../services/api';
import EvenementCard from '../components/EvenementCard';
import Message from '../components/Message';

export default function Evenements() {
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchEvenements() {
      try {
        const res = await api.get('/evenements');
        setEvenements(res.data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    fetchEvenements();
  }, []);

  const resultat = evenements.filter((ev) =>
    ev.titre.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Chargement des evenements...</p>;
  if (error) return <Message>{error}</Message>;

  return (
    <div>
      <div className="page-header">
        <h2>Evenements ({resultat.length})</h2>
        <input
          className="search"
          placeholder="Rechercher un evenement..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {resultat.length === 0 ? (
        <p>Aucun evenement pour le moment.</p>
      ) : (
        <div className="card-grid">
          {resultat.map((ev) => (
            <EvenementCard key={ev._id} evenement={ev} />
          ))}
        </div>
      )}
    </div>
  );
}
