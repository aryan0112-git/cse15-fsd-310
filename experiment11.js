# Experiment 11: Dockerize Node.js and MongoDB App

## Aim

Build a Docker image for a Node.js application and run the app with MongoDB using Docker Compose.

## Requirements

- Docker Desktop
- Node.js
- Docker Compose

## Setup

1. Open Docker Desktop and wait until the engine is running.
2. Open a terminal in the folder containing `Dockerfile` and `compose.yaml`.
3. Build and start the services with the run command below.
4. Open `http://localhost:3000` in your browser.

## Run

```bash
docker compose up --build
```

## Expected concepts / operations

- Dockerfile
- .dockerignore
- compose.yaml
- MongoDB container
- Node.js container

## Useful Docker commands

```bash
docker compose up --build
docker compose ps
docker compose down
```

`docker compose down -v` also deletes the named database volume and its stored data.

## Notes

- Use the matching source code from the practical booklet.
- Run commands from the correct experiment folder.
- Do not upload `node_modules`, `.env`, passwords, or database credentials to GitHub.
- Add screenshots of successful output if required by your instructor.
