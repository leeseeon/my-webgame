import express from "express";
import http from "http";
import {Server} from "socket.io"

const app = express();
const server = http.createServer(app);
const io = new Server(server);

let onlineUsers = 0;

io.on("connection", (socket) => {
  onlineUsers++;
  io.emit("updateUserCount", onlineUsers);

  socket.on("disconnect", () => {
    onlineUsers--;
    io.emit("updateUserCount", onlineUsers);
  });
});

app.use(express.static("."));

const PORT = 3000;

server.listen(PORT, ()=> {
    console.log(`Server running at http:// localhost:${PORT}`);
});