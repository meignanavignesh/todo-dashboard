const fs = require("fs");
const { v4: uuid } = require("uuid");

const FILE = "./data/todos.json";

function getTodos() {
  const data = fs.readFileSync(FILE);
  return JSON.parse(data);
}

function saveTodos(todos) {
  fs.writeFileSync(
    FILE,
    JSON.stringify(todos, null, 2)
  );
}

exports.getAllTodos = (req, res) => {
  res.json(getTodos());
};

exports.getTodo = (req, res) => {
  const todos = getTodos();

  const todo = todos.find(
    t => t.id === req.params.id
  );

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found"
    });
  }

  res.json(todo);
};

exports.createTodo = (req, res) => {
  const todos = getTodos();

  const newTodo = {
    id: uuid(),
    title: req.body.title,
    description: req.body.description,
    completed: false,
    priority: req.body.priority,
    dueDate: req.body.dueDate
  };

  todos.push(newTodo);

  saveTodos(todos);

  res.status(201).json(newTodo);
};

exports.updateTodo = (req, res) => {
  const todos = getTodos();

  const index = todos.findIndex(
    t => t.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Todo not found"
    });
  }

  todos[index] = {
    ...todos[index],
    ...req.body
  };

  saveTodos(todos);

  res.json(todos[index]);
};

exports.deleteTodo = (req, res) => {
  let todos = getTodos();

  const exists = todos.find(
    t => t.id === req.params.id
  );

  if (!exists) {
    return res.status(404).json({
      message: "Todo not found"
    });
  }

  todos = todos.filter(
    t => t.id !== req.params.id
  );

  saveTodos(todos);

  res.json({
    message: "Todo deleted successfully"
  });
};