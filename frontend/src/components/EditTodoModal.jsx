import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function EditTodoModal({
  todo,
  fetchTodos,
  closeModal,
}) {
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(
    todo.description
  );
  const [priority, setPriority] = useState(
    todo.priority
  );
  const [dueDate, setDueDate] = useState(
    todo.dueDate || ""
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/todos/${todo.id}`,
        {
          ...todo,
          title,
          description,
          priority,
          dueDate,
        }
      );

      toast.success("Todo Updated!");

      fetchTodos();
      closeModal();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-slate-900 p-8 rounded-3xl w-[500px] shadow-2xl">
        <h2 className="text-3xl text-white mb-6">
          Edit Todo
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            className="w-full p-3 rounded-xl bg-slate-800 text-white mb-4"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <textarea
            rows="4"
            className="w-full p-3 rounded-xl bg-slate-800 text-white mb-4"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />

          <select
            className="w-full p-3 rounded-xl bg-slate-800 text-white mb-4"
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <input
            type="date"
            className="w-full p-3 rounded-xl bg-slate-800 text-white mb-6"
            value={dueDate}
            onChange={(e) =>
              setDueDate(e.target.value)
            }
          />

          <div className="flex gap-4">
            <button className="bg-blue-600 px-6 py-3 rounded-xl">
              Update
            </button>

            <button
              type="button"
              onClick={closeModal}
              className="bg-red-600 px-6 py-3 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTodoModal;