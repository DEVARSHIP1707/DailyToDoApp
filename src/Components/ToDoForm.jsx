import React from "react";
import { useToDo } from "../Contexts/ToDoContext";

function ToDoForm() {
  const [todo, setTodo] = React.useState("");

  const { addTodo } = useToDo();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!todo) return;

    addTodo({
      todo,
      completed: false,
    });

    setTodo("");
  };

  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your todo"
        className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5 focus:bg-white/50"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-r-lg"
      >
        Add
      </button>
    </form>
  );
}

export default ToDoForm;