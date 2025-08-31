import { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaClipboardList } from "react-icons/fa";

const API_URL = "http://localhost:4000/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(API_URL);
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await axios.post(API_URL, { title: newTodo, completed: false });
    setNewTodo("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTodos();
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.title);
  };

  const saveEdit = async (id) => {
    await axios.put(`${API_URL}/${id}`, { title: editingText, completed: false });
    setEditingId(null);
    setEditingText("");
    fetchTodos();
  };

  return (
    <>
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center flex items-center justify-center gap-2 mb-6 text-emerald-800">
          <FaClipboardList /> To-Do List
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter new task"
            className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button
            onClick={addTodo}
            className="bg-rose-800 text-white px-4 py-2 rounded-lg transition"
          >
            Add
          </button>
        </div>

        {/* List */}
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-neutral-100 p-3 rounded-lg shadow-sm"
            >
              {editingId === todo.id ? (
                <input
                  type="text"
                  className="flex-1 border rounded-lg p-2 mr-2"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
              ) : (
                <span className="flex-1">{todo.title}</span>
              )}

              <div className="flex gap-2">
                {editingId === todo.id ? (
                  <button
                    onClick={() => saveEdit(todo.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition"
                  >
                   Update
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(todo)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    <FaEdit />
                  </button>
                )}
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
    </>
  );
}

export default App;
