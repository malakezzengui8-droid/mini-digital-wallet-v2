const app=require("./app")

// création server
//const server = http.createServer((req, res) => {
  // response
  //   res.writeHead(200, { "Content-Type": "application/json" });

  // router(req, res);
//});

// lancement server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});



