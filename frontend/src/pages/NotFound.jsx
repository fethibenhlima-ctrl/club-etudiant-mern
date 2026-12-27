import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="hero">
      <h2>404 - Page introuvable</h2>
      <button className="btn" onClick={() => navigate(-1)}>&larr; Retour</button>
    </div>
  );
}
