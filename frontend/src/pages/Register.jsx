import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api, { getErrorMessage } from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import Message from '../components/Message';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      return setErreur('Le mot de passe doit contenir au moins 6 caracteres');
    }
    try {
      setErreur('');
      const res = await api.post('/auth/register', form);
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      navigate('/mon-espace');
    } catch (err) {
      setErreur(getErrorMessage(err));
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Inscription</h2>
      <Message>{erreur}</Message>

      <label>Nom complet</label>
      <input name="name" value={form.name} onChange={handleChange} required />

      <label>Email</label>
      <input name="email" type="email" value={form.email} onChange={handleChange} required />

      <label>Mot de passe (6 caracteres min.)</label>
      <input
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        required
      />

      <button className="btn" type="submit">Creer mon compte</button>
      <p>
        Deja membre ? <Link to="/login">Se connecter</Link>
      </p>
    </form>
  );
}
