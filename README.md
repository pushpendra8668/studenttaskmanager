Student Task Manager
A simple full-stack web application that helps students organize and
track their academic tasks.
Features
- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed or pending
- Filter tasks by All, Pending, and Completed
- View task counts
- Save tasks locally in a JSON file
Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Storage: JSON file (data/tasks.json)
This version uses local JSON-file storage and does not require
MongoDB.

Project Structure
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
├── package-lock.json
├── README.md
└── server.js
Requirements
- Node.js
- npm
Installation and Setup
1. Clone the repository:
   git clone https://github.com/pushpendra8668/studenttaskmanager.git
2. Open the project folder:
   cd studenttaskmanager/Student-Task-Manager
   If your repository contains the project files directly in its root,
   use cd studenttaskmanager instead.
3. Install dependencies:
   npm install
4. Start the application:
   npm run dev
5. Open your browser at:
   http://localhost:5000
Keep the terminal running while using the application.
API
The application exposes its task API at:
GET http://localhost:5000/api/tasks
The API supports task-management operations used by the frontend.
Student Details
- Name: Pushpendra Maurya
- Roll Number: 202410101150203
- Course: B.Tech CS (DS + AI)
- Section: 57--58
GitHub Repository
https://github.com/pushpendra8668/studenttaskmanager
Future Enhancements
- Deploy the application to a public hosting platform
- Add user authentication
- Add task priorities and due dates
- Add search, reminders, and calendar views
Made as a student full-stack web development project.
