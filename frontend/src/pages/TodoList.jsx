import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaCheckCircle,
  FaClipboardList,
  FaHourglassHalf,
  FaSearch,
} from "react-icons/fa";

import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";
import EditTodoModal from "../components/EditTodoModal";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editTodo, setEditTodo] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/todos"
      );

      setTodos(res.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch todos");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/todos/${id}`
      );

      toast.success("Todo Deleted");
      fetchTodos();
    } catch (err) {
      toast.error("Delete Failed");
    }
  };

  const toggleComplete = async (todo) => {
    try {
      await axios.put(
        `http://localhost:5000/api/todos/${todo.id}`,
        {
          ...todo,
          completed: !todo.completed,
        }
      );

      toast.success(
        todo.completed
          ? "Marked Pending"
          : "Marked Completed"
      );

      fetchTodos();
    } catch (err) {
      toast.error("Update Failed");
    }
  };

  const completed = todos.filter(
    (t) => t.completed
  ).length;

  const pending =
    todos.length - completed;

  const completionPercentage =
    todos.length === 0
      ? 0
      : Math.round(
          (completed / todos.length) * 100
        );

  const filteredTodos = todos.filter(
    (todo) =>
      todo.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      todo.description
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white p-8">
      <h1 className="text-5xl font-bold text-center mb-10">
         Todo Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-slate-800/50 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
          <FaClipboardList className="text-4xl mb-4 text-blue-400" />

          <h2 className="text-xl">
            Total Todos
          </h2>

          <p className="text-5xl font-bold">
            {todos.length}
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
          <FaCheckCircle className="text-4xl mb-4 text-green-400" />

          <h2 className="text-xl">
            Completed
          </h2>

          <p className="text-5xl font-bold text-green-400">
            {completed}
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
          <FaHourglassHalf className="text-4xl mb-4 text-yellow-400" />

          <h2 className="text-xl">
            Pending
          </h2>

          <p className="text-5xl font-bold text-yellow-400">
            {pending}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-10">
        <div className="flex justify-between mb-2">
          <span>Progress</span>

          <span>
            {completionPercentage}%
          </span>
        </div>

        <div className="bg-slate-700 rounded-full h-4">
          <div
            className="bg-green-500 h-4 rounded-full transition-all duration-500"
            style={{
              width: `${completionPercentage}%`,
            }}
          />
        </div>
      </div>

      {/* Search */}
      <div className="mb-8 relative">
        <FaSearch className="absolute left-4 top-4 text-gray-400" />

        <input
          type="text"
          placeholder="Search Todos..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full bg-slate-800 p-4 pl-12 rounded-2xl outline-none"
        />
      </div>

      {/* Add Todo Modal */}
      {showModal && (
        <TodoForm
          fetchTodos={fetchTodos}
          closeModal={() =>
            setShowModal(false)
          }
        />
      )}

      {/* Edit Todo Modal */}
      {editTodo && (
        <EditTodoModal
          todo={editTodo}
          fetchTodos={fetchTodos}
          closeModal={() =>
            setEditTodo(null)
          }
        />
      )}

      {/* Floating Add Button */}
      <button
        onClick={() =>
          setShowModal(true)
        }
        className="fixed bottom-10 right-10 bg-blue-600 hover:bg-blue-700 w-16 h-16 rounded-full text-4xl shadow-2xl"
      >
        +
      </button>

      {/* Todo Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={
              toggleComplete
            }
            setEditTodo={setEditTodo}
          />
        ))}
      </div>
    </div>
  );
}

export default TodoList;