# Experiment 12: Student Management System using React, Express and MongoDB

## Aim

Build a basic student management app with a React frontend, Express/Mongoose backend, and Docker setup for local deployment.

## Requirements

- Node.js
- React with Vite
- Express
- MongoDB
- Docker Desktop

## Setup

1. Install dependencies in both `backend` and `frontend`.
2. Create `backend/.env` from `.env.example` for local non-Docker execution.
3. For Docker execution, run Compose from the project root.
4. Open `http://localhost:8080` for the containerized frontend. For Vite development, run `npm run dev` inside `frontend`.

## Run

```bash
docker compose up --build
```

## Expected concepts / operations

- React frontend
- Express API
- MongoDB
- Dockerfiles
- Docker Compose
- Render deployment notes

## API testing

Use Thunder Client in VS Code or Postman. For POST/PUT requests, select JSON as the body type and send a sample body such as:

```json
{
  "name": "Aman",
  "age": 21,
  "course": "B.Tech CSE"
}
```

## Deployment note

For Render, deploy the frontend and backend as separate services, configure the backend environment variables in Render, use MongoDB Atlas for the hosted database, and restrict CORS to the deployed frontend domain. Update the frontend API URL for production.

## Notes

- Use the matching source code from the practical booklet.
- Run commands from the correct experiment folder.
- Do not upload `node_modules`, `.env`, passwords, or database credentials to GitHub.
- Add screenshots of successful output if required by your instructor.
