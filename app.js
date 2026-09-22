const fs = require("fs");

fs.readFile("student.json", "utf8", (err, data) => {
    if (err) {
        console.log("Error reading file");
        return;
    }

    const student = JSON.parse(data);

    console.log("Student Name:", student.name);
    console.log("Roll No:", student.rollNo);
    console.log("Course:", student.course);
    console.log("College:", student.college);
});