"use client";
import { useEffect, useState } from "react";

export default function Playlists() {
  const [user, setUser] = useState<any>(null);   // user chargé côté client
  const [playlists, setPlaylists] = useState<any[]>([]);
  const [newName, setNewName] = useState("");

  // Charge le user après le rendu client (évite "sessionStorage is not defined")
  useEffect(() => {
    const u = sessionStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
  }, []);

  // Charge les playlists
  const load = async () => {
    if (!user) return;
    const res = await fetch(`http://localhost:3001/api/playlists/${user.id}`);
    setPlaylists(await res.json());
  };

  useEffect(() => {
    if (user) load();
  }, [user]);

  // Crée une playlist
  const create = async () => {
    if (!user) return;
    if (playlists.length >= 20) return alert("Max 20 playlists");

    await fetch("http://localhost:3001/api/playlists/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_utilisateur: user.id, nom_playlist: newName }),
    });

    setNewName("");
    load();
  };

  return (
    <div className="bg-gray-900 p-4 rounded shadow text-white">
      <h2 className="text-xl font-bold mb-3">Mes playlists</h2>

      {/* Formulaire création */}
      <div className="flex gap-2 mb-4">
        <input
          className="p-2 bg-gray-800 rounded border border-gray-700"
          placeholder="Nom de playlist"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button onClick={create} className="bg-red-500 px-3 py-1 rounded">
          Créer
        </button>
      </div>

      {/* Liste */}
      <ul className="space-y-2">
        {playlists.map((p) => (
          <li key={p.id} className="p-2 bg-gray-800 rounded">
            {p.nom_playlist}
          </li>
        ))}
      </ul>
    </div>
  );
}