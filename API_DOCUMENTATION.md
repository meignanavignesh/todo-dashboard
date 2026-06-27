# API Documentation

Base URL:

```
http://localhost:5000/api/todos
```

## Get All Todos

```
GET /api/todos
```

Returns all todos.

---

## Get Single Todo

```
GET /api/todos/:id
```

Returns a single todo.

---

## Create Todo

```
POST /api/todos
```

Body:

```json
{
  "title": "Learn React",
  "description": "Study hooks",
  "priority": "High",
  "dueDate": "2026-07-01"
}
```

---

## Update Todo

```
PUT /api/todos/:id
```

Updates an existing todo.

---

## Delete Todo

```
DELETE /api/todos/:id
```

Deletes a todo.
