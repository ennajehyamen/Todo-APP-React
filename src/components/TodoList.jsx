import TodoItem from './TodoItem';

function TodoList({ tasks, toggleComplete, toggleArchive }) {
  if (tasks.length === 0) {
    return <p>Aucune tâche à afficher.</p>;
  }

  return (
    <ul>
      {tasks.map(task => (
        <TodoItem 
          key={task.id} 
          task={task} 
          toggleComplete={toggleComplete}
          toggleArchive={toggleArchive}
        />
      ))}
    </ul>
  );
}

export default TodoList;
