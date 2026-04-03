# Todo API

A simple Todo API built with Express.js featuring CRUD operations with in-memory storage and comprehensive unit tests.

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

Or directly:

```bash
node src/index.js
```

The server runs on **http://localhost:3000** by default. You can override with the `PORT` environment variable:

```bash
PORT=4000 npm start
```

## Running Tests

```bash
npm test
```

Unit tests use Jest and cover all business logic in `todoService.js` with 100% isolation via `beforeEach` reset.

## API Endpoints

### 1. Create a Todo
**POST** `/todos`

**Request:**
```json
{
  "title": "Buy milk"
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "title": "Buy milk",
  "completed": false,
  "createdAt": "2026-04-02T10:30:00.000Z"
}
```

**Error:** `400 Bad Request` (missing/empty title)

---

### 2. Get All Todos
**GET** `/todos`

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "title": "Buy milk",
    "completed": false,
    "createdAt": "2026-04-02T10:30:00.000Z"
  },
  {
    "id": 2,
    "title": "Write report",
    "completed": true,
    "createdAt": "2026-04-02T11:00:00.000Z"
  }
]
```

---

### 3. Get a Specific Todo
**GET** `/todos/:id`

**Response:** `200 OK`
```json
{
  "id": 1,
  "title": "Buy milk",
  "completed": false,
  "createdAt": "2026-04-02T10:30:00.000Z"
}
```

**Error:** `404 Not Found` (ID doesn't exist)

---

### 4. Update a Todo
**PUT** `/todos/:id`

**Request:**
```json
{
  "title": "Buy milk and eggs",
  "completed": true
}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "title": "Buy milk and eggs",
  "completed": true,
  "createdAt": "2026-04-02T10:30:00.000Z"
}
```

**Errors:**
- `400 Bad Request` (missing/empty title or invalid completed value)
- `404 Not Found` (ID doesn't exist)

---

### 5. Delete a Todo
**DELETE** `/todos/:id`

**Response:** `200 OK` (returns deleted todo)
```json
{
  "id": 1,
  "title": "Buy milk",
  "completed": false,
  "createdAt": "2026-04-02T10:30:00.000Z"
}
```

**Error:** `404 Not Found` (ID doesn't exist)

---

## Example Requests (curl)

```bash
# Create a todo
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'

# Get all todos
curl http://localhost:3000/todos

# Get a specific todo
curl http://localhost:3000/todos/1

# Update a todo
curl -X PUT http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk and eggs", "completed": true}'

# Delete a todo
curl -X DELETE http://localhost:3000/todos/1
```

## Data Structure

All todos are stored in memory with the following fields:

```javascript
{
  id: number,           // Auto-incremented integer
  title: string,        // Non-empty, trimmed text
  completed: boolean,   // Task status
  createdAt: string     // ISO 8601 timestamp
}
```

## Validation Rules

- **title**: Required, must be non-empty string (whitespace trimmed)
- **completed**: Must be boolean (on update)
- **id**: Auto-generated, used for GET/PUT/DELETE operations

## Storage

- **Current:** In-memory JavaScript array (data disappears on server restart)
- **Future:** Planned migration to SQLite for persistence

## Project Structure

```
src/
  ├─ index.js              # Server setup and Express configuration
  ├─ routes/
  │  └─ todos.js           # Route handlers (HTTP layer)
  └─ services/
     └─ todoService.js     # Business logic and validation (data layer)
test/
  └─ todoService.test.js   # Jest unit tests (12 tests, 100% pass)
```

## Testing Details

- **Framework:** Jest
- **Coverage:** 12 unit tests covering all CRUD operations and error cases
- **Isolation:** Each test resets state via `beforeEach()` → `todoService.reset()`
- **Areas Tested:**
  - Input validation (empty title, whitespace, boolean)
  - ID generation and auto-increment
  - CRUD operations (create, read, update, delete)
  - Error handling (not found, invalid data)
  - State isolation between tests

## Future Enhancements

- [ ] SQLite persistence (currently in-memory only)
- [ ] Query filtering (e.g., `GET /todos?completed=true`)
- [ ] Bulk operations (e.g., `DELETE /todos`)
- [ ] Pagination for large todo lists
- [ ] Due dates and priority levels
- [ ] User authentication and per-user todos
- [ ] Integration tests with `supertest`
- [ ] API documentation with Swagger/OpenAPI
- [ ] Docker containerization
