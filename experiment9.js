# Experiment 9: REST API using Express and MongoDB

## Aim

Build a REST API with POST, GET, PUT and DELETE endpoints backed by MongoDB using Mongoose.

## Requirements

- Node.js
- MongoDB
- Express
- Mongoose
- dotenv
- Nodemon (development)

## Setup

1. Open this experiment's folder in VS Code.
2. Run `npm init -y` if the folder does not already contain `package.json`.
3. Install the packages listed in the practical instructions, if any.
4. Create the source file(s) using the code supplied in the practical booklet.

## Run

```bash
npm run dev
```

## Expected concepts / operations

- POST /students
- GET /students
- PUT /students/:id
- DELETE /students/:id

## API testing

Use Thunder Client in VS Code or Postman. For POST/PUT requests, select JSON as the body type and send a sample body such as:

```json
{
  "name": "Aman",
  "age": 21,
  "course": "B.Tech CSE"
}
```

## Environment variables

Create a `.env` file locally with your MongoDB connection string and port. Do not commit `.env` to GitHub. Commit an `.env.example` file with placeholder values instead.

## Notes

- Use the matching source code from the practical booklet.
- Run commands from the correct experiment folder.
- Do not upload `node_modules`, `.env`, passwords, or database credentials to GitHub.
- Add screenshots of successful output if required by your instructor.
