import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Accueil() {
  const user = useSelector((state) => state.auth.user);

  return (
    <section className="hero">
      <h2>Bienvenue au Club Etudiant</h2>
      <p>
        Consultez les evenements du club, inscrivez-vous aux ateliers, obtenez votre carte de
        membre et donnez votre avis.
      </p>
      {user && <p>Connecte en tant que <strong>{user.name}</strong> ({user.role}).</p>}
      <div className="actions">
        <Link to="/evenements" className="btn">Voir les evenements</Link>
        {!user && <Link to="/register" className="btn btn-secondary">Devenir membre</Link>}
      </div>
    </section>
  );
}
