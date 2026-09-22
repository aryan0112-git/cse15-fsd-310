//synchronous
function sum(){
    console.log("20");
}
function example(){
    console.log("1")
    sum();
    console.log("3")
}
example();
//non synchronous 
console.log("1");

setTimeout(() => {
    console.log("20");
}, 2000);

console.log("3");
// promises
console.log("1");

let promise = new Promise((resolve) => {
    setTimeout(() => {
        resolve("20");
    }, 2000);
});

promise.then((result) => {
    console.log(result);
});

console.log("3");