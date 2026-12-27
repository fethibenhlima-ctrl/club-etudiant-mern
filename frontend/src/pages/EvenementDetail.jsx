import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api, { getErrorMessage } from '../services/api';
import Message from '../components/Message';

export default function EvenementDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const isAdmin = user?.role === 'admin';

  const [evenement, setEvenement] = useState(null);
  const [ateliers, setAteliers] = useState([]);
  const [avis, setAvis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');

  const [nouvelAtelier, setNouvelAtelier] = useState({ titre: '', animateur: '', duree: 60 });
  const [nouvelAvis, setNouvelAvis] = useState({ note: 5, commentaire: '' });

  useEffect(() => {
    async function fetchAll() {
      try {
        const [resEv, resAt, resAv] = await Promise.all([
          api.get(`/evenements/${id}`),
          api.get(`/ateliers?evenement=${id}`),
          api.get(`/avis?evenement=${id}`)
        ]);
        setEvenement(resEv.data);
        setAteliers(resAt.data);
        setAvis(resAv.data);
      } catch (err) {
        setErreur(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, [id]);

  if (loading) return <p>Chargement...</p>;
  if (!evenement) return <Message>{erreur || 'Evenement introuvable'}</Message>;

  const estInscrit = user && evenement.participants.some((p) => p._id === user._id);

  const handleInscription = async () => {
    try {
      setErreur('');
      const res = estInscrit
        ? await api.delete(`/evenements/${id}/inscription`)
        : await api.post(`/evenements/${id}/inscription`);
      setEvenement(res.data);
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  const handleDeleteEvenement = async () => {
    if (!window.confirm('Supprimer cet evenement ?')) return;
    try {
      await api.delete(`/evenements/${id}`);
      navigate('/evenements');
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  const handleAddAtelier = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/ateliers', { ...nouvelAtelier, evenement: id });
      setAteliers([...ateliers, res.data]);
      setNouvelAtelier({ titre: '', animateur: '', duree: 60 });
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  const handleDeleteAtelier = async (atelierId) => {
    try {
      await api.delete(`/ateliers/${atelierId}`);
      setAteliers(ateliers.filter((a) => a._id !== atelierId));
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  const handleAddAvis = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/avis', { ...nouvelAvis, evenement: id });
      setAvis([res.data, ...avis]);
      setNouvelAvis({ note: 5, commentaire: '' });
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  const handleDeleteAvis = async (avisId) => {
    try {
      await api.delete(`/avis/${avisId}`);
      setAvis(avis.filter((a) => a._id !== avisId));
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  const moyenne = avis.length
    ? (avis.reduce((somme, a) => somme + a.note, 0) / avis.length).toFixed(1)
    : '-';

  return (
    <div className="detail">
      <Link to="/evenements">&larr; Retour a la liste</Link>
      <Message>{erreur}</Message>

      <div className="card">
        <span className="badge">{new Date(evenement.date).toLocaleDateString('fr-FR')}</span>
        <h2>{evenement.titre}</h2>
        <p>{evenement.description}</p>
        <p className="muted">Lieu : {evenement.lieu}</p>
        <p className="muted">
          Places : {evenement.participants.length} / {evenement.placesMax} - Note moyenne : {moyenne}
        </p>

        <div className="actions">
          {user ? (
            <button className="btn" onClick={handleInscription}>
              {estInscrit ? 'Me desinscrire' : "M'inscrire"}
            </button>
          ) : (
            <Link to="/login" className="btn">Connectez-vous pour vous inscrire</Link>
          )}
          {isAdmin && (
            <>
              <Link to={`/evenements/${id}/modifier`} className="btn btn-secondary">Modifier</Link>
              <button className="btn btn-danger" onClick={handleDeleteEvenement}>Supprimer</button>
            </>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Participants ({evenement.participants.length})</h3>
        {evenement.participants.length === 0 ? (
          <p className="muted">Aucun inscrit.</p>
        ) : (
          <ul>
            {evenement.participants.map((p) => (
              <li key={p._id}>{p.name}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="card">
        <h3>Ateliers ({ateliers.length})</h3>
        <ul>
          {ateliers.map((a) => (
            <li key={a._id}>
              <strong>{a.titre}</strong> - anime par {a.animateur} ({a.duree} min)
              {isAdmin && (
                <button className="btn-link" onClick={() => handleDeleteAtelier(a._id)}>
                  supprimer
                </button>
              )}
            </li>
          ))}
        </ul>

        {isAdmin && (
          <form className="inline-form" onSubmit={handleAddAtelier}>
            <input
              placeholder="Titre de l'atelier"
              value={nouvelAtelier.titre}
              onChange={(e) => setNouvelAtelier({ ...nouvelAtelier, titre: e.target.value })}
              required
            />
            <input
              placeholder="Animateur"
              value={nouvelAtelier.animateur}
              onChange={(e) => setNouvelAtelier({ ...nouvelAtelier, animateur: e.target.value })}
              required
            />
            <input
              type="number"
              min="15"
              value={nouvelAtelier.duree}
              onChange={(e) => setNouvelAtelier({ ...nouvelAtelier, duree: Number(e.target.value) })}
            />
            <button className="btn" type="submit">+ Atelier</button>
          </form>
        )}
      </div>

      <div className="card">
        <h3>Avis ({avis.length})</h3>

        {estInscrit && (
          <form className="inline-form" onSubmit={handleAddAvis}>
            <select
              value={nouvelAvis.note}
              onChange={(e) => setNouvelAvis({ ...nouvelAvis, note: Number(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>{n} / 5</option>
              ))}
            </select>
            <input
              placeholder="Votre commentaire"
              value={nouvelAvis.commentaire}
              onChange={(e) => setNouvelAvis({ ...nouvelAvis, commentaire: e.target.value })}
            />
            <button className="btn" type="submit">Publier</button>
          </form>
        )}

        {avis.length === 0 ? (
          <p className="muted">Aucun avis.</p>
        ) : (
          <ul>
            {avis.map((a) => (
              <li key={a._id}>
                <strong>{a.note}/5</strong> - {a.commentaire} <em>({a.auteur?.name})</em>
                {user && (user._id === a.auteur?._id || isAdmin) && (
                  <button className="btn-link" onClick={() => handleDeleteAvis(a._id)}>
                    supprimer
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
