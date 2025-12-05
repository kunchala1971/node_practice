const http = require("http");
const server = http.createServer();
server.on("request", (req, res) => {
  if (req.url === "/getusers") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        id: 1,
        name: "Srnivasarao",
      })
    );
  } else if (req.url === "/") {
     res.statusCode = 200;
    res.end("Root is Mounted");
  } else {
     res.statusCode = 400;
    res.end("Url Not Existed");
  }
});
server.listen(3300, () => {
  console.log("server start at http://localhost:3300/getusers");
});
