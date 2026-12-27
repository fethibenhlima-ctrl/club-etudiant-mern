import React from 'react';
import { Link } from 'react-router-dom';

export default function EvenementCard({ evenement }) {
  const nbInscrits = evenement.participants?.length || 0;

  return (
    <div className="card">
      <span className="badge">{new Date(evenement.date).toLocaleDateString('fr-FR')}</span>
      <h3>{evenement.titre}</h3>
      <p className="muted">Lieu : {evenement.lieu}</p>
      <p className="muted">
        Inscrits : {nbInscrits} / {evenement.placesMax}
      </p>
      <Link to={`/evenements/${evenement._id}`}>Voir le detail &rarr;</Link>
    </div>
  );
}
