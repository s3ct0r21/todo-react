import { useState } from "react";

function TaskList() {

  const [tasks, setTasks] = useState([
    {id: 1, text: "Tâche 1", completed: false},
    {id: 2, text: "Tâche 2", completed: true},
    {id: 3, text: "Tâche 3", completed: false}
  ]);

  const [showCompleted, setShowCompleted] = useState(true);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const toggleShow = () => {
    setShowCompleted(!showCompleted);
  };

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, {
        id: Math.max(...tasks.map(t => t.id), 0) + 1,
        text: input,
        completed: false
      }]);
      setInput("");
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      setTasks(tasks.map(task =>
        task.id === id ? {...task, text: editText} : task
      ));
      setEditingId(null);
    }
  };

  const filteredTasks = showCompleted
    ? tasks
    : tasks.filter(task => !task.completed);

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? {...task, completed: !task.completed} : task
    ));
  };

  return (
    <div>
      <h2>Liste des tâches</h2>

      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nouvelle tâche"
      />
      <button onClick={addTask}>Ajouter</button>

      <button onClick={toggleShow}>
        {showCompleted ? "Masquer complétées" : "Afficher toutes"}
      </button>

      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            {editingId === task.id ? (
              <>
                <input 
                  type="text" 
                  value={editText} 
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(task.id)}>Sauvegarder</button>
                <button onClick={() => setEditingId(null)}>Annuler</button>
              </>
            ) : (
              <>
                {task.text} - {task.completed ? " ✅" : " ❌"}
                <button onClick={() => toggleTask(task.id)}>
                  Changer l'état
                </button>
                <button onClick={() => startEdit(task)}>Modifier</button>
                <button onClick={() => deleteTask(task.id)}>Supprimer</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default TaskList;