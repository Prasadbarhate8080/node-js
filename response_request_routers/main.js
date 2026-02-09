const express = require("express");
const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/", (req, res) => {
  console.log("hey its get request");
  res.send("Hello World!");
});

app.post("/", (req, res) => {
  console.log("hey its a post request");
  res.send("hello world post");
});
app.put("/", (req, res) => {
  console.log("hey its a put request");
  res.send("hello world put");
});

app.get("/index",(req, res) => {
     console.log("hey its index");
     res.sendFile('templates/index.html',{root:__dirname});
  })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
