"use client"; // <-- indique que ce composant est un Client Component

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [user, setUser] = useState<any | null>(null); // user côté client
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Récupère l'utilisateur depuis sessionStorage uniquement côté client
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <nav className="w-full bg-red-700 text-white flex items-center justify-between px-4 py-3 shadow-md relative">
      <div className="flex items-center">
        <img src="/assets/images/logo.png" alt="Logo" className="h-10 w-10" />
      </div>

      {/* Menu Desktop */}
      <div className="hidden md:flex items-center gap-6 text-lg">
        <button className="hover:text-red-400 transition">Videos</button>
        <button className="hover:text-red-400 transition">Shorts</button>

        {!user && (
          <>
            <button onClick={() => (window.location.href = "/register")} className="hover:text-red-400 transition">
              Inscription
            </button>
            <button onClick={() => (window.location.href = "/login")} className="hover:text-red-400 transition">
              Connexion
            </button>
          </>
        )}

        {user && (
          <div className="relative">
            <button onClick={() => setShowUserMenu(!showUserMenu)} className="hover:text-red-400 transition">
              {user.pseudo}
            </button>
            {showUserMenu && (
              <div className="absolute right-0 mt-2 bg-gray-800 border border-gray-700 rounded-lg p-4 w-48 shadow-lg z-10">
                <p className="text-sm text-gray-300">{user.nom} {user.prenom}</p>
                <p className="text-sm text-gray-400 mb-2">{user.email}</p>
                <button className="w-full text-left text-blue-400 hover:underline mb-2">Mon profil</button>
                <button onClick={handleLogout} className="text-red-400 hover:underline">Déconnexion</button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Menu Burger Mobile */}
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "✖" : "☰"}
      </button>

      {isOpen && (
        <div className="absolute top-16 right-0 bg-gray-900 w-56 p-4 border-l border-gray-700 md:hidden flex flex-col gap-3 z-10">
          <button className="hover:text-red-400 transition">Videos</button>
          <button className="hover:text-red-400 transition">Shorts</button>

          {!user && (
            <>
              <button onClick={() => (window.location.href = "/register")} className="hover:text-red-400 transition">Inscription</button>
              <button onClick={() => (window.location.href = "/login")} className="hover:text-red-400 transition">Connexion</button>
            </>
          )}

          {user && (
            <>
              <p className="text-gray-300 border-b border-gray-700 pb-2">
                {user.nom} {user.prenom}<br />
                <span className="text-gray-500 text-sm">{user.email}</span>
              </p>
              <button className="text-blue-400 hover:underline mb-2">Mon profil</button>
              <button onClick={handleLogout} className="text-red-400 hover:underline">Déconnexion</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}