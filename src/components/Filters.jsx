import styles from './Filters.module.css';
function Filters({ showArchived, setShowArchived }) {
  return (
    <label className={styles.filter}>
      <input 
        type="checkbox"
        checked={showArchived}
        onChange={(e) => setShowArchived(e.target.checked)}
      />
      Afficher les tâches archivées
    </label>
  );
}

export default Filters;
