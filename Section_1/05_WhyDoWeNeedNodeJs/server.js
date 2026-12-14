const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req);
  res.end("Hi from servedssr");
});

console.log("heri");
server.listen(1111);
