const { Server } = require("socket.io");
const http = require("http");

const server = http.createServer();

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("Pantalla conectada:", socket.id);

  socket.on("test-girls", () => {
    io.emit("empuje", { equipo: "girls", fuerza: 3 });
  });

  socket.on("test-boys", () => {
    io.emit("empuje", { equipo: "boys", fuerza: 3 });
  });
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Servidor socket listo en puerto 4000");
});