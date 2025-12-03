// index.js (backend)
import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import bcrypt from "bcrypt";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

const db = await mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "fakeyt",
});

// INSCRIPTION
app.post("/api/register", async (req, res) => {
  const { nom, prenom, pseudo, mail, motdepasse } = req.body;

  const hash = await bcrypt.hash(motdepasse, 10);

  await db.execute(
    "INSERT INTO utilisateurs (nom, prenom, pseudo, mail, motdepasse) VALUES (?, ?, ?, ?, ?)",
    [nom, prenom, pseudo, mail, hash]
  );

  res.json({ message: "Compte créé avec succès !" });
});

// CONNEXION
app.post("/api/login", async (req, res) => {
  const { mail, motdepasse } = req.body;

  const [rows] = await db.execute("SELECT * FROM utilisateurs WHERE mail = ?", [
    mail,
  ]);

  if (rows.length === 0)
    return res.json({ success: false, message: "Email introuvable" });

  const user = rows[0];
  const ok = await bcrypt.compare(motdepasse, user.motdepasse);

  if (!ok)
    return res.json({ success: false, message: "Mot de passe incorrect" });

  res.json({
    success: true,
    message: "Connexion réussie",
    user: {
      id: user.id,
      pseudo: user.pseudo,
    },
  });
});


// --- Route API pour les vidéos ---
app.get("/api/videos", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM videos LIMIT 30");
    res.json(rows);
  } catch (err) {
    console.error("Erreur BDD:", err);
    res.status(500).json({
      message: "Erreur serveur : impossible de récupérer les vidéos.",
    });
  }
});

// Récupérer l'historique d'un utilisateur
app.get("/api/historique/:id_utilisateur", async (req, res) => {
  const { id_utilisateur } = req.params;

  try {
    const [rows] = await db.execute(
      `SELECT h.id_video, v.titre, v.miniature, v.duree, v.categorie, DATE(h.date_visonnage) AS jour
       FROM historique h
       JOIN videos v ON v.id = h.id_video
       WHERE h.id_utilisateur = ?
       GROUP BY jour, h.id_video
       ORDER BY h.date_visonnage DESC`,
      [id_utilisateur]
    );

    res.json(rows);
  } catch (err) {
    console.error("Erreur historique :", err);
    res.status(500).json({ message: "Erreur lors de la récupération de l'historique" });
  }
});

// Ajouter une vidéo à l'historique
app.post("/api/historique", async (req, res) => {
  const { id_utilisateur, id_video } = req.body;

  try {
    // Supprimer l'ancienne entrée du jour pour cette vidéo
    await db.execute(
      `DELETE FROM historique 
       WHERE id_utilisateur = ? AND id_video = ? AND DATE(date_visonnage) = CURDATE()`,
      [id_utilisateur, id_video]
    );

    // Ré-insérer pour qu’elle soit en haut
    await db.execute(
      `INSERT INTO historique (id_utilisateur, id_video) VALUES (?, ?)`,
      [id_utilisateur, id_video]
    );

    res.json({ message: "Vidéo ajoutée à l’historique" });
  } catch (err) {
    console.error("Erreur ajout historique :", err);
    res.status(500).json({ message: "Erreur lors de l'ajout" });
  }
});

app.delete("/api/historique/:id_utilisateur", async (req, res) => {
  const { id_utilisateur } = req.params;

  try {
    await db.execute("DELETE FROM historique WHERE id_utilisateur = ?", [
      id_utilisateur,
    ]);

    res.json({ message: "Historique supprimé" });
  } catch (err) {
    console.error("Erreur suppression historique :", err);
    res.status(500).json({ message: "Erreur lors de la suppression" });
  }
});

app.listen(3001, () => console.log("API running on port 3001"));