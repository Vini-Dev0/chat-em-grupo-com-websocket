import app from "./app.js";
import http from "http";
import { Server } from "socket.io";

const server = http.createServer(app);
const io = new Server(server);

let messages = [];

io.on("connection", (socket) => {
  console.log(`socket conectado ${socket.id}`);

  socket.emit("previousMessage", messages);
  socket.on("sendMessage", (data) => {
    messages.push(data);
    socket.broadcast.emit("receivedMessage", data);
  });
});

server.listen(3000, () => {
  console.log("API pronta");
});
