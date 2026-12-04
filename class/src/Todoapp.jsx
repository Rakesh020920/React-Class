import React from "react";

function TodoApp() {
  const [task, setTask] = React.useState("");
  const [todos, setTodos] = React.useState([]);

  // Input change
  const handleChange = (e) => {
    setTask(e.target.value);
  };

  // Add task
  const handleAdd = () => {
    if (task !== "") {
      setTodos([...todos, task]);
      setTask("");
    }
  };

  // Delete task
  const handleDelete = (index) => {
    const newTodos = todos.filter((item, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={handleChange}
      />

      <button onClick={handleAdd}>Add</button>

      {todos.map((item, index) => (
        <div key={index}>
          <h3>
            {item}
            <button onClick={() => handleDelete(index)}>
              Delete
            </button>
          </h3>
        </div>
      ))}
    </div>
  );
}

export default TodoApp;