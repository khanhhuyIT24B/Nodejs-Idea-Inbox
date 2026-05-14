
const app = require("../app");
const http = require("http");


const port = process.env.PORT || 3000;
app.set("port", port);


const server = http.createServer(app);


server.listen(port, () => {
  console.log(` http://localhost:${port}`);
});


server.on("error", (error) => {
  if (error.syscall !== "listen") throw error;
  console.error(`Lỗi: Cổng ${port} đã được sử dụng!`);
  process.exit(1);
});