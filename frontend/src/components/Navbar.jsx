import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import { useTheme } from '../context/ThemeContext';

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <h1 className="brand">Club Etudiant</h1>

        <nav className="nav-links">
          <NavLink to="/" end className={linkClass}>Accueil</NavLink>
          <NavLink to="/evenements" end className={linkClass}>Evenements</NavLink>

          {user && <NavLink to="/mon-espace" className={linkClass}>Mon espace</NavLink>}
          {user?.role === 'admin' && (
            <>
              <NavLink to="/evenements/nouveau" className={linkClass}>+ Evenement</NavLink>
              <NavLink to="/admin/membres" className={linkClass}>Membres</NavLink>
            </>
          )}

          {user ? (
            <button className="btn btn-light" onClick={handleLogout}>
              Deconnexion ({user.name})
            </button>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Connexion</NavLink>
              <NavLink to="/register" className={linkClass}>Inscription</NavLink>
            </>
          )}

          <button className="btn btn-light" onClick={toggleTheme}>
            {theme === 'light' ? 'Sombre' : 'Clair'}
          </button>
        </nav>
      </div>
    </header>
  );
}
