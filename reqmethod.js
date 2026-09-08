const http =require("http");

const server = http.createServer((req, res) => {
    console.log(req.method);
    res.write("Request received");
});

server.listen(3000);