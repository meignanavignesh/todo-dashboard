import {
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaInfoCircle,
  FaCalendarAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function TodoItem({
  todo,
  deleteTodo,
  toggleComplete,
  setEditTodo,
}) {
  const isOverdue =
    todo.dueDate &&
    !todo.completed &&
    new Date(todo.dueDate) <
      new Date(
        new Date().toDateString()
      );

  return (
    <div className="bg-slate-800/50 backdrop-blur-lg p-6 rounded-3xl shadow-xl hover:scale-105 transition duration-300 border border-slate-700">

      {/* Title */}
      <div className="flex justify-between items-start">
        <h2 className="text-2xl font-bold text-white">
          {todo.title}
        </h2>

        {todo.completed ? (
          <span className="text-green-400 font-semibold">
            ✅ Completed
          </span>
        ) : (
          <span className="text-yellow-400 font-semibold">
            ⏳ Pending
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-gray-300 mt-4">
        {todo.description}
      </p>

      {/* Priority + Due Date */}
      <div className="flex justify-between items-center mt-5 flex-wrap gap-3">

        <span
          className={`px-4 py-2 rounded-full text-white font-semibold ${
            todo.priority === "High"
              ? "bg-red-500"
              : todo.priority === "Medium"
              ? "bg-yellow-500"
              : "bg-green-500"
          }`}
        >
          {todo.priority}
        </span>

        <div className="flex items-center gap-2 text-gray-300">
          <FaCalendarAlt />

          <span>
            {todo.dueDate ||
              "No Due Date"}
          </span>
        </div>
      </div>

      {/* Overdue Warning */}
      {isOverdue && (
        <div className="mt-4 text-red-400 font-semibold">
          ⚠️ This task is overdue
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mt-6">

        {/* Complete Toggle */}
        <button
          onClick={() =>
            toggleComplete(todo)
          }
          className={`px-4 py-2 rounded-xl text-white flex items-center gap-2 ${
            todo.completed
              ? "bg-yellow-600 hover:bg-yellow-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          <FaCheckCircle />

          {todo.completed
            ? "Mark Pending"
            : "Complete"}
        </button>

        {/* Edit */}
        <button
          onClick={() =>
            setEditTodo(todo)
          }
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-white flex items-center gap-2"
        >
          <FaEdit />
          Edit
        </button>

        {/* Delete */}
        <button
          onClick={() =>
            deleteTodo(todo.id)
          }
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl text-white flex items-center gap-2"
        >
          <FaTrash />
          Delete
        </button>

        {/* Details Page */}
        <Link
          to={`/todo?id=${todo.id}`}
          className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-xl text-white flex items-center gap-2"
        >
          <FaInfoCircle />
          Details
        </Link>
      </div>
    </div>
  );
}

export default TodoItem;