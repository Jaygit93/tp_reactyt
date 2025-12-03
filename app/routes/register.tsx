// app/routes/register.tsx
import { useState } from "react";
import type { FormEvent } from "react";

export default function RegisterPage() {

  // Message affiché pour notifier l'utilisateur (succès ou erreur)
  const [message, setMessage] = useState("");

  /**
   * handleSubmit()
   * Fonction déclenchée lorsque l'utilisateur clique sur "Créer un compte".
   * Elle récupère les valeurs du formulaire et les envoie à l’API d’inscription.
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // e.currentTarget représente le <form>, ce qui permet de lire ses champs
    const form = e.currentTarget;

    // Objet contenant toutes les données à envoyer au backend
    const data = {
      nom: (form.elements.namedItem("nom") as HTMLInputElement).value,
      prenom: (form.elements.namedItem("prenom") as HTMLInputElement).value,
      pseudo: (form.elements.namedItem("pseudo") as HTMLInputElement).value,
      mail: (form.elements.namedItem("mail") as HTMLInputElement).value,
      motdepasse: (form.elements.namedItem("motdepasse") as HTMLInputElement).value,
    };

    // Envoi au backend Node
    const res = await fetch("http://localhost:3001/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const json = await res.json();

    // On affiche le message renvoyé par le backend
    setMessage(json.message);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-red-600 shadow p-6 rounded w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Inscription</h1>

        {/* Champ NOM */}
        <div className="flex flex-col space-y-1">
          <label htmlFor="nom" className="text-black font-medium">Nom :</label>
          <input
            id="nom"
            name="nom"
            type="text"
            placeholder="Dupont"
            required
            className="border p-2 w-full rounded"
          />
        </div>

        {/* Champ PRENOM */}
        <div className="flex flex-col space-y-1">
          <label htmlFor="prenom" className="text-black font-medium">Prénom :</label>
          <input
            id="prenom"
            name="prenom"
            type="text"
            placeholder="Jean"
            required
            className="border p-2 w-full rounded"
          />
        </div>

        {/* Champ PSEUDO */}
        <div className="flex flex-col space-y-1">
          <label htmlFor="pseudo" className="text-black font-medium">Pseudo :</label>
          <input
            id="pseudo"
            name="pseudo"
            type="text"
            placeholder="JeanDpt85"
            required
            className="border p-2 w-full rounded"
          />
        </div>

        {/* Champ EMAIL */}
        <div className="flex flex-col space-y-1">
          <label htmlFor="mail" className="text-black font-medium">Email :</label>
          <input
            id="mail"
            name="mail"
            type="email"
            placeholder="email@example.com"
            required
            className="border p-2 w-full rounded"
          />
        </div>

        {/* Champ MOT DE PASSE */}
        <div className="flex flex-col space-y-1">
          <label htmlFor="motdepasse" className="text-black font-medium">Mot de passe :</label>
          <input
            id="motdepasse"
            name="motdepasse"
            type="password"
            placeholder="Votre mot de passe"
            required
            className="border p-2 w-full rounded"
            pattern="^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$"
            title="6 caractères minimum, incluant une majuscule, une minuscule et un chiffre"
          />
        </div>

        <button className="bg-red-700 text-white w-full py-2 rounded hover:bg-blue-700">
          Créer un compte
        </button>

        {message && (
          <p className="text-center text-green-600 font-medium">{message}</p>
        )}
      </form>
    </div>
  );
}