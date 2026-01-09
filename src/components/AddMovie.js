import { useState } from "react";
// Composant pour ajouter un nouveau film
function AddMovie({ addMovie }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [note, setNote] = useState(0);
// Gérer la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();

    addMovie({
      title,
      description,
      posterURL,
      note: Number(note),
    });

    // Réinitialiser le formulaire
    setTitle("");
    setDescription("");
    setPosterURL("");
    setNote(0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>➕ Ajouter un film</h3>

      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="URL de l'affiche"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Note"
        value={note}
        min="0"
        max="5"
        onChange={(e) => setNote(e.target.value)}
        required
      />

      <button type="submit">Ajouter</button>
    </form>
  );
}

export default AddMovie;