# Experiment 5: Express GET, POST, PUT and DELETE Routes

## Aim

Implement CRUD-style HTTP routes for an in-memory students collection.

## Requirements

- Node.js
- Express
- Thunder Client or Postman

## Setup

1. Open this experiment's folder in VS Code.
2. Run `npm init -y` if the folder does not already contain `package.json`.
3. Install the packages listed in the practical instructions, if any.
4. Create the source file(s) using the code supplied in the practical booklet.

## Run

```bash
node server.js
```

## Expected concepts / operations

- GET /students
- POST /students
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

## Notes

- Use the matching source code from the practical booklet.
- Run commands from the correct experiment folder.
- Do not upload `node_modules`, `.env`, passwords, or database credentials to GitHub.
- Add screenshots of successful output if required by your instructor.
