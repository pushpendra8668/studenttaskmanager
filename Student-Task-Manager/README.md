# Student Task Manager (TaskMate)

A beginner-friendly full-stack project built with HTML, CSS, vanilla JavaScript, Node.js, Express and JSON file storage.

## Requirements
- Node.js (LTS version)
- A code editor such as Visual Studio Code
- A browser

**MongoDB is not required.** Tasks are saved in `data/tasks.json`.

## Run the project on Windows

1. Extract the ZIP file.
2. Open the extracted `Student-Task-Manager` folder in VS Code.
3. Open the VS Code terminal: **Terminal > New Terminal**.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the server:

   ```bash
   npm run dev
   ```

   Or use `npm start`.

6. Open this address in your browser:

   http://localhost:5000

Keep the terminal open while using the website. Press `Ctrl + C` in the terminal to stop the server.

## Features
- Add tasks with optional descriptions
- Edit task title and description
- Mark tasks complete or pending
- Delete tasks
- Filter all, pending and completed tasks
- Dashboard counts
- Data persists in `data/tasks.json`

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Add a task |
| PUT | `/api/tasks/:id` | Edit a task |
| PATCH | `/api/tasks/:id/toggle` | Toggle completion |
| DELETE | `/api/tasks/:id` | Delete a task |

## Project structure

```text
Student-Task-Manager/
├── data/
│   └── tasks.json
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── index.html
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Beginner note
The browser frontend calls the Express backend using `fetch()`. The backend reads and writes tasks to `data/tasks.json`. This is suitable for learning and local demos. For a production multi-user application, use a database and add authentication.
