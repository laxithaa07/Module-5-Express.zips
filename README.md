# Express Student API

A simple REST API using Node.js and Express. It supports viewing, adding, updating, and deleting student records. Data is stored in memory, so it resets when the server restarts.

## Requirements
- Node.js
- npm

## Run the project

1. Open this folder in VS Code.
2. Open the terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

5. Open `http://localhost:3000` in your browser.

## API endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `/students` | Get all students |
| GET | `/students/1` | Get one student |
| POST | `/students` | Add a student |
| PUT | `/students/1` | Update a student |
| DELETE | `/students/1` | Delete a student |

## Example POST body

```json
{
  "name": "Kaviya",
  "department": "AI&DS"
}
```

Use Postman or another API client to test POST, PUT, and DELETE requests.
