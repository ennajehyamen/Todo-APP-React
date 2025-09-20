import React, { useState } from 'react';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import styles from './App.module.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Faire les courses', isCompleted: false, isArchived: false },
    { id: 2, text: "Réviser pour l'examen", isCompleted: false, isArchived: false },
    { id: 3, text: 'Faire du sport', isCompleted: true, isArchived: false },
  ]);

  const [search, setSearch] = useState('');
  const [showArchived, setShowArchived] = useState(false);

  const addTask = (text) => {
    if (text.trim() === '') return;
    const newTask = {
      id: Date.now(),
      text,
      isCompleted: false,
      isArchived: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  const toggleArchive = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, isArchived: !t.isArchived } : t));
  };

  // Filtrage des tâches
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.text.toLowerCase().includes(search.toLowerCase());
    const matchesArchive = showArchived ? true : !task.isArchived;
    return matchesSearch && matchesArchive;
  });

  return (
    <div className={styles.container}>
      <Header />
      <TodoForm addTask={addTask} />
      <SearchBar search={search} setSearch={setSearch} />
      <Filters showArchived={showArchived} setShowArchived={setShowArchived} />
      <TodoList tasks={filteredTasks} toggleComplete={toggleComplete} toggleArchive={toggleArchive} />
    </div>
  );
}

export default App;
