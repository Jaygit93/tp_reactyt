"use client";
import { useEffect, useState } from "react";

interface HistoryEntry {
  id: number;
  id_video: number;
  titre: string;
  date_creation: string;
}

export default function History() {
  // Historique regroupé par jour
  const [history, setHistory] = useState<Record<string, HistoryEntry[]>>({});

  // Stocke le user récupéré uniquement côté client
  const [user, setUser] = useState<{ id: number } | null>(null);

  // ⚠️ Charge le user après le rendu client (évite l'erreur sessionStorage is not defined)
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // Charge l'historique utilisateur
  const loadHistory = async () => {
    if (!user) return;

    const res = await fetch(`http://localhost:3001/api/history/${user.id}`);
    const data: HistoryEntry[] = await res.json();

    // Regroupe par date YYYY-MM-DD
    const grouped: Record<string, HistoryEntry[]> = {};

    data.forEach((entry) => {
      const day = entry.date_creation.split(" ")[0];

      if (!grouped[day]) grouped[day] = [];

      // Retire doublon si la vidéo était déjà dans ce jour
      grouped[day] = grouped[day].filter(
        (v) => v.id_video !== entry.id_video
      );

      // Ajoute la nouvelle entrée en premier (vidéo la plus récente)
      grouped[day].unshift(entry);
    });

    setHistory(grouped);
  };

  // Charge l'historique dès que l'utilisateur est disponible
  useEffect(() => {
    if (user) loadHistory();
  }, [user]);

  // Supprime l'historique
  const clearHistory = async () => {
    if (!user) return;

    await fetch(`http://localhost:3001/api/history/delete/${user.id}`, {
      method: "DELETE",
    });

    setHistory({});
  };

  return (
    <div className="bg-gray-900 p-4 rounded text-white shadow">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Mon historique</h2>

        {user && (
          <button
            onClick={clearHistory}
            className="text-red-400 hover:underline"
          >
            Supprimer l’historique
          </button>
        )}
      </div>

      {/* Aucun historique */}
      {Object.keys(history).length === 0 && (
        <p className="text-gray-400 mt-3">Aucune vidéo vue.</p>
      )}

      {/* Historique groupé par jour */}
      {Object.entries(history).map(([day, videos]) => (
        <div key={day} className="mt-4">
          <h3 className="font-semibold text-gray-300">{day}</h3>

          <ul className="ml-4 mt-2 list-disc">
            {videos.map((v) => (
              <li key={v.id}>{v.titre}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}