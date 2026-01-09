// Composant pour filtrer les films par titre et note
function Filter({ setSearchTitle, setSearchNote }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Filtrer par titre"
        onChange={(e) => setSearchTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Note minimum"
        onChange={(e) => setSearchNote(Number(e.target.value))}
      />
    </div>
  );
}

export default Filter;