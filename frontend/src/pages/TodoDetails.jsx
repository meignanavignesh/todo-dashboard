import {
  Link,
  useSearchParams,
} from "react-router-dom";
import {
  useEffect,
  useState,
} from "react";
import axios from "axios";

function TodoDetails() {
  const [todo, setTodo] =
    useState(null);

  const [searchParams] =
    useSearchParams();

  const id =
    searchParams.get("id");

  useEffect(() => {
    if (id) {
      axios
        .get(
          `http://localhost:5000/api/todos/${id}`
        )
        .then((res) =>
          setTodo(res.data)
        );
    }
  }, [id]);

  if (!todo) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex justify-center items-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <Link
        to="/"
        className="text-blue-400"
      >
        ← Back
      </Link>

      <div className="bg-slate-800 p-10 rounded-3xl mt-10">
        <h1 className="text-5xl font-bold mb-8">
          {todo.title}
        </h1>

        <p className="mb-4 text-xl">
          {todo.description}
        </p>

        <p className="mb-3">
          Priority:
          {" "}
          {todo.priority}
        </p>

        <p className="mb-3">
          Completed:
          {" "}
          {todo.completed
            ? "Yes"
            : "No"}
        </p>

        <p className="mb-3">
          Due Date:
          {" "}
          {todo.dueDate}
        </p>

        <p className="text-gray-400">
          ID:
          {" "}
          {todo.id}
        </p>
      </div>
    </div>
  );
}

export default TodoDetails;