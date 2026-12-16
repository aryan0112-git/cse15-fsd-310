# Experiment 8: MongoDB CRUD Operations

## Aim

Insert five student records, find students older than 20, update a student's age using `$set`, and delete one student.

## Requirements

- MongoDB Community Server or MongoDB Atlas
- mongosh

## Setup

1. Start MongoDB locally, or connect to your MongoDB Atlas cluster.
2. Open a terminal and run `mongosh`.
3. Select the database with `use studentDB`.
4. Run the MongoDB commands provided in the practical code/PDF.

## Run

```bash
mongosh
```

## Expected concepts / operations

- insertMany()
- find({ age: { $gt: 20 } })
- updateOne() with $set
- deleteOne()

## Notes

- Use the matching source code from the practical booklet.
- Run commands from the correct experiment folder.
- Do not upload `node_modules`, `.env`, passwords, or database credentials to GitHub.
- Add screenshots of successful output if required by your instructor.
