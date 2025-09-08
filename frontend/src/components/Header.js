import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = React.memo(() => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
  <header className="bg-emerald-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl text-white">📋</span>
            <span className="text-xl font-bold text-white">TaskManager</span>
          </Link>
          <nav className="flex space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg text-sm font-medium ${isActive('/') ? 'bg-emerald-700 text-white' : 'text-white hover:bg-emerald-800'}`}
            >
              🏠 Accueil
            </Link>
            <Link
              to="/add"
              className={`px-4 py-2 rounded-lg text-sm font-medium ${isActive('/add') ? 'bg-emerald-700 text-white' : 'text-white hover:bg-emerald-800'}`}
            >
              ➕ Ajouter
            </Link>
            <Link
              to="/stats"
              className={`px-4 py-2 rounded-lg text-sm font-medium ${isActive('/stats') ? 'bg-emerald-700 text-white' : 'text-white hover:bg-emerald-800'}`}
            >
              📊 Statistiques
            </Link>
            <Link
              to="/categories"
              className={`px-4 py-2 rounded-lg text-sm font-medium ${isActive('/categories') ? 'bg-emerald-700 text-white' : 'text-white hover:bg-emerald-800'}`}
            >
              🏷️ Catégories
            </Link>
            <Link
              to="/calendar"
              className={`px-4 py-2 rounded-lg text-sm font-medium ${isActive('/calendar') ? 'bg-emerald-700 text-white' : 'text-white hover:bg-emerald-800'}`}
            >
              📅 Calendrier
            </Link>
            <Link
              to="/focus"
              className={`px-4 py-2 rounded-lg text-sm font-medium ${isActive('/focus') ? 'bg-emerald-700 text-white' : 'text-white hover:bg-emerald-800'}`}
            >
              🎯 Focus
            </Link>
            <Link
              to="/achievements"
              className={`px-4 py-2 rounded-lg text-sm font-medium ${isActive('/achievements') ? 'bg-emerald-700 text-white' : 'text-white hover:bg-emerald-800'}`}
            >
              🏆 Trophées
            </Link>
            <Link
              to="/about"
              className={`px-4 py-2 rounded-lg text-sm font-medium ${isActive('/about') ? 'bg-emerald-700 text-white' : 'text-white hover:bg-emerald-800'}`}
            >
              ℹ️ À propos
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;