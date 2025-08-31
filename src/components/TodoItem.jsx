import { useState } from "react";

function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleSave = () => {
    if (editTitle.trim()) {
      onEdit(todo.id, editTitle);
      setIsEditing(false);
    }
  };

  return (
    <li className="flex justify-between items-center bg-white shadow-md p-3 rounded-lg mb-3">
      {isEditing ? (
        <div className="flex gap-2 w-full">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="flex-1 px-2 py-1 border rounded-lg"
          />
          <button
            onClick={handleSave}
            className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Save
          </button>
        </div>
      ) : (
        <>
          <span
            onClick={() => onToggle(todo)}
            className={`flex-1 cursor-pointer ${
              todo.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {todo.title}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="px-2 py-1 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="px-2 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              ❌
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
