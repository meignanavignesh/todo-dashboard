import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function TodoForm({
  fetchTodos,
  closeModal,
}) {
  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [priority, setPriority] =
    useState("Medium");

  const [dueDate, setDueDate] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error(
        "Title is required"
      );
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/todos",
        {
          title,
          description,
          priority,
          dueDate,
        }
      );

      toast.success(
        "Todo Created!"
      );

      fetchTodos();
      closeModal();
    } catch (err) {
      toast.error(
        "Failed to create todo"
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-slate-900 p-8 rounded-3xl w-[500px] shadow-2xl">

        <h2 className="text-3xl text-white mb-6">
          Add New Todo
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Title */}
          <input
            type="text"
            placeholder="Todo Title"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            className="w-full p-3 rounded-xl bg-slate-800 text-white mb-4 outline-none"
          />

          {/* Description */}
          <textarea
            rows="4"
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            className="w-full p-3 rounded-xl bg-slate-800 text-white mb-4 outline-none"
          />

          {/* Priority */}
          <select
            value={priority}
            onChange={(e) =>
              setPriority(
                e.target.value
              )
            }
            className="w-full p-3 rounded-xl bg-slate-800 text-white mb-4 outline-none"
          >
            <option value="High">
              High
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="Low">
              Low
            </option>
          </select>

          {/* Due Date */}
          <input
            type="date"
            value={dueDate}
            onChange={(e) =>
              setDueDate(
                e.target.value
              )
            }
            className="w-full p-3 rounded-xl bg-slate-800 text-white mb-6 outline-none"
          />

          <div className="flex gap-4">

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white"
            >
              Add Todo
            </button>

            <button
              type="button"
              onClick={closeModal}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl text-white"
            >
              Cancel
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}

export default TodoForm;