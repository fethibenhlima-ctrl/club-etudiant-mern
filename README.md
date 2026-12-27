# Club Étudiant — Projet MERN

Application web de gestion d'un club étudiant : membres, cartes de membre, événements,
ateliers et avis. Stack **MongoDB, Express, React, Node.js**, sécurisée par **JWT** et **bcrypt**.

## Liens en ligne

| | URL |
|---|---|
| Application (Vercel) | https://club-etudiant-mern.vercel.app |
| API (Render) | https://club-etudiant-mern.onrender.com |
| Code source (GitHub) | https://github.com/fethibenhlima-ctrl/club-etudiant-mern |

> L'API est hébergée sur l'offre gratuite de Render : après une période d'inactivité,
> la première requête peut prendre environ 50 secondes.

## 1. Les 5 modèles (MongoDB / Mongoose)

| # | Modèle | Champs principaux | Relation |
|---|--------|-------------------|----------|
| 1 | `User` | name, email, password (haché), role (`membre` / `admin`) | — |
| 2 | `CarteMembre` | user, numero, telephone, filiere, dateAdhesion | **1:1** avec User (`unique: true`) |
| 3 | `Evenement` | titre, description, date, lieu, placesMax, **participants: [User]**, createur | **N:N** avec User |
| 4 | `Atelier` | titre, animateur, duree, evenement | **1:N** (un événement → plusieurs ateliers) |
| 5 | `Avis` | note (1–5), commentaire, auteur, evenement | interaction User ↔ Evenement |

`.populate()` est utilisé dans les contrôleurs (participants, createur, auteur, user, evenement).

## 2. Architecture

```
backend/
  src/
    config/db.js              connexion MongoDB Atlas
    models/                   5 schémas Mongoose
    controllers/              logique métier (async/await + try/catch)
    routes/                   express.Router() : verbe + URL -> contrôleur
    middlewares/authMiddleware.js   protect (JWT) + adminOnly (rôles)
    utils/handleError.js      gestion commune des erreurs (400 / 409 / 500)
    seed.js                   crée le premier admin
    server.js                 chef d'orchestre
frontend/
  src/
    main.jsx                  Provider Redux + ThemeProvider + BrowserRouter
    App.jsx                   table des routes (routes imbriquées)
    layouts/RootLayout.jsx    Navbar + <Outlet /> + Footer
    redux/                    store + authSlice (session JWT, localStorage)
    context/ThemeContext.jsx  thème clair/sombre (useContext)
    services/api.js           instance Axios + intercepteurs (Bearer, 401)
    components/               Navbar, ProtectedRoute, EvenementCard, Message, Footer
    pages/                    Accueil, Login, Register, Evenements, EvenementDetail,
                              EvenementForm, MonEspace, AdminMembres, NotFound
```

## 3. Routes de l'API

| Méthode | URL | Accès |
|---------|-----|-------|
| POST | `/api/auth/register` | public (rôle forcé à `membre`) |
| POST | `/api/auth/login` | public |
| GET | `/api/auth/me` | connecté |
| GET | `/api/users` | admin |
| PUT | `/api/users/:id/role` | admin |
| DELETE | `/api/users/:id` | admin |
| GET / PUT | `/api/cartes/me` | connecté |
| POST | `/api/cartes` | connecté |
| GET | `/api/cartes` | admin |
| GET | `/api/evenements` (`?search=`) | public |
| GET | `/api/evenements/mes-evenements` | connecté |
| GET | `/api/evenements/:id` | public |
| POST / PUT / DELETE | `/api/evenements[/:id]` | admin |
| POST / DELETE | `/api/evenements/:id/inscription` | connecté |
| GET | `/api/ateliers?evenement=<id>` | public |
| POST / PUT / DELETE | `/api/ateliers[/:id]` | admin |
| GET | `/api/avis?evenement=<id>` | public |
| POST | `/api/avis` | connecté et inscrit à l'événement |
| DELETE | `/api/avis/:id` | auteur de l'avis ou admin |

Codes utilisés : 200, 201, 400, 401, 403, 404, 409, 500.

## 4. Lancer le projet en local

Prérequis : Node.js LTS et un cluster MongoDB Atlas (M0).

**Terminal 1 – API**
```bash
cd backend
npm install
copy .env.example .env      # puis remplir MONGODB_URI et JWT_SECRET
npm run seed                # crée l'admin : admin@club.tn / admin123
npm run dev                 # http://localhost:5000
```

**Terminal 2 – React**
```bash
cd frontend
npm install
copy .env.example .env
npm run dev                 # http://localhost:5173
```

**Comptes de démonstration**

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| admin | `admin@club.tn` | `admin123` |
| membre | `sara@club.tn` | `test1234` |

## 5. Déploiement

1. **MongoDB Atlas** : cluster M0, utilisateur base de données, accès réseau `0.0.0.0/0`.
2. **Render** (dossier `backend`) : Build `npm install`, Start `npm start`.
   Variables : `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (= URL Vercel).
3. **Vercel** (dossier `frontend`) : framework Vite. Variable : `VITE_API_URL` (= URL Render + `/api`).
   Le fichier `vercel.json` redirige toutes les URL vers `index.html` (React Router).

Le fichier `.env` n'est jamais commité (voir `.gitignore`).

## 6. Techniques React utilisées

Composants réutilisables (props) · `useState` / `useEffect` · React Router (routes imbriquées,
`<Outlet />`, `NavLink`, `useParams`, `useNavigate`, route 404) · formulaires contrôlés ·
état global Redux Toolkit (`createSlice`, `useSelector`, `useDispatch`) · `useContext` (thème) ·
Axios (instance + intercepteurs requête/réponse) · session persistée (`localStorage`) ·
`<ProtectedRoute>` (connecté / admin) · affichage conditionnel.
