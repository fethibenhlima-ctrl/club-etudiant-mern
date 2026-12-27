import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Accueil from './pages/Accueil';
import Login from './pages/Login';
import Register from './pages/Register';
import Evenements from './pages/Evenements';
import EvenementDetail from './pages/EvenementDetail';
import EvenementForm from './pages/EvenementForm';
import MonEspace from './pages/MonEspace';
import AdminMembres from './pages/AdminMembres';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Accueil />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="evenements" element={<Evenements />} />
        <Route path="evenements/:id" element={<EvenementDetail />} />

        <Route
          path="mon-espace"
          element={
            <ProtectedRoute>
              <MonEspace />
            </ProtectedRoute>
          }
        />

        <Route
          path="evenements/nouveau"
          element={
            <ProtectedRoute adminOnly>
              <EvenementForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="evenements/:id/modifier"
          element={
            <ProtectedRoute adminOnly>
              <EvenementForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/membres"
          element={
            <ProtectedRoute adminOnly>
              <AdminMembres />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
