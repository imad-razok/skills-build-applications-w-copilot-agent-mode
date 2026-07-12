import { NavLink, Route, Routes } from 'react-router-dom';
import './App.css';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';

const navItems = [
  { to: '/', label: 'Overview' },
  { to: '/activities', label: 'Activities' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/teams', label: 'Teams' },
  { to: '/users', label: 'Users' },
  { to: '/workouts', label: 'Workouts' },
];

function Home() {
  return (
    <section className="row align-items-center g-5">
      <div className="col-lg-7">
        <p className="text-primary fw-semibold text-uppercase">OctoFit Tracker</p>
        <h1 className="display-4 fw-bold mb-3">Build stronger habits with a modern fitness hub.</h1>
        <p className="lead text-muted mb-4">
          Track workouts, grow your team, and stay motivated with personalized challenges and leaderboards.
        </p>
        <div className="d-flex gap-3 flex-wrap">
          <NavLink className="btn btn-primary btn-lg" to="/users">
            Explore members
          </NavLink>
          <NavLink className="btn btn-outline-secondary btn-lg" to="/workouts">
            Browse workouts
          </NavLink>
        </div>
      </div>
      <div className="col-lg-5">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h2 className="h4 fw-semibold mb-3">What’s included</h2>
            <ul className="list-group list-group-flush">
              <li className="list-group-item px-0">Activity logging and progress insights</li>
              <li className="list-group-item px-0">Team creation and shared goals</li>
              <li className="list-group-item px-0">Competitive leaderboard tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <main className="container py-4 py-lg-5">
      <header className="mb-4">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
          <div>
            <p className="text-primary fw-semibold text-uppercase mb-1">OctoFit Tracker</p>
            <h1 className="h3 mb-0">Presentation tier dashboard</h1>
          </div>
          <div className="text-muted small">
            API base: {import.meta.env.VITE_CODESPACE_NAME ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api` : 'http://localhost:8000/api'}
          </div>
        </div>
        <nav className="nav nav-pills mt-3 flex-wrap">
          {navItems.map((item) => (
            <NavLink key={item.to} className="nav-link" to={item.to} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/users" element={<Users />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </main>
  );
}

export default App;
