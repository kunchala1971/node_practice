const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });
  res.end("This is my first Server");
});

server.listen(3300, () => {
  console.log("server start at http://localhost:3300");
});
