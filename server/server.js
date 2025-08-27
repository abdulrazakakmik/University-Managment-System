//server.js
const express = require("express");
const cors = require("cors");
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const PORT = 4000;

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
    methods: ["POST", "GET"],
    credentials: true,
  }
});

app.use(cors({
  // origin: "http://localhost:5173",
  origin: "*",
  credentials: true,
}));

app.use(express.json());

io.on('connection', (socket) => {
  socket.on("join_room", (data) => {
    socket.join(data);
    console.log(`User with ID: ${socket.id} joined room: ${data}`);
  });

  socket.on("send_message", (data) => {
    socket.to(data.room).emit("receive_message", data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const universitiesRoutes = require("./src/university/routes");

app.get("/", (req, res) => {
  res.status(200).json({ message: "message" });
});
app.use("/university", universitiesRoutes);

// Handle undefined routes
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found",
    message: `The route ${req.originalUrl} does not exist on this server.`,
  });
});

// Centralized error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error", message: err.message });
});

server.listen(PORT, () => {
  console.log("the server is on port " + PORT);
});
