import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api, { getErrorMessage } from '../services/api';
import Message from '../components/Message';

export default function AdminMembres() {
  const moi = useSelector((state) => state.auth.user);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await api.get('/users');
        setUsers(res.data);
      } catch (err) {
        setErreur(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  const changerRole = async (u) => {
    const nouveauRole = u.role === 'admin' ? 'membre' : 'admin';
    try {
      const res = await api.put(`/users/${u._id}/role`, { role: nouveauRole });
      setUsers(users.map((x) => (x._id === u._id ? res.data : x)));
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  const supprimer = async (u) => {
    if (!window.confirm(`Supprimer ${u.name} ?`)) return;
    try {
      await api.delete(`/users/${u._id}`);
      setUsers(users.filter((x) => x._id !== u._id));
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Gestion des membres ({users.length})</h2>
      <Message>{erreur}</Message>

      <table className="table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                {u._id !== moi._id && (
                  <>
                    <button className="btn btn-secondary" onClick={() => changerRole(u)}>
                      {u.role === 'admin' ? 'Retirer admin' : 'Passer admin'}
                    </button>{' '}
                    <button className="btn btn-danger" onClick={() => supprimer(u)}>
                      Supprimer
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
