//Using Node.js’s built-in events module, create an EventEmitter. Register multiple listeners for a response event, then emit the event by passing name and id as arguments and display them in the console.
const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("response", () => {
    console.log("Response received");
});

emitter.on("response", () => {
    console.log("Another listener called");
});

emitter.on("response", (name, id) => {
    console.log("Name:", name);
    console.log("ID:", id);
});

emitter.emit("response", "Harry", 25);