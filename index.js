const http = require("http");
const data = require("./data");
const colors = require("colors");
// let error = colors.rainbow;

colors.setTheme({
  silly: "rainbow",
  input: "grey",
  verbose: "cyan",
  prompt: "grey",
  info: "green",
  data: "grey",
  help: "cyan",
  warn: "yellow",
  debug: "blue",
  error: "red",
});
http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify(data));
    res.end();
  })
  .listen(5600);

colors.setTheme({
  custom: ["red", "underline"],
});

console.log(colors.custom("Hello"));

//   const http = require("http");

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/html" });
//   res.write("<h1>Hello this is from API</h1>");
//   res.end();
// });

// server.listen(5600, () => {
//   console.log("Server is running on http://localhost:5600");
// });
