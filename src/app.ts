// import dotenv from "dotenv";
// dotenv.config();
// import express from "express";
// import cors from "cors";
// import roomRoutes from "./routes/roomRoutes"
// import wordRoutes from "./routes/wordRoutes"
// import { loadWords } from "./services/wordService.js";
// import gameRoutes from "./routes/gameRoutes"
// loadWords();// esto hay que ponerlo para cargar el json si no no aperecen las palabras


// const app = express();

// const PORT = process.env.PORT || 3000;

// app.use(cors({
//   origin: process.env.CORS_ORIGIN,
//   credentials: true
// }));
// app.use(express.json());
// app.use("/api/rooms", roomRoutes)
// app.use("/api/words", wordRoutes);

// app.use("/api/game", gameRoutes); // /start y /word

// app.get("/", (req, res) => {
//   res.send("Servidor de Impostor funcionando!");
// });

// app.listen(PORT, () => {
//   console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
// });

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import http from "http";
import { Server as SocketIOServer } from "socket.io";

import roomRoutes from "./routes/roomRoutes";
import wordRoutes from "./routes/wordRoutes";
import { loadWords } from "./services/wordService.js";
import gameRoutes from "./routes/gameRoutes";
import { findRoom, addPlayerToRoomService } from "./services/roomService.js";

// Cargar JSON
loadWords();

// 1️ Crear app Express como siempre
const app = express();

// 2️ Crear servidor HTTP manual (necesario para Socket.IO)
const httpServer = http.createServer(app);

// 3️ Crear servidor de WebSockets
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  },
});

// 4️ Middlewares Express
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());

// 5️ Rutas API
app.use("/api/rooms", roomRoutes);
app.use("/api/words", wordRoutes);
app.use("/api/game", gameRoutes);

app.get("/", (req, res) => {
  res.send("Servidor de Impostor funcionando con WebSockets!");
});

console.log("⬜ Iniciando Socket.IO…");

// 6️ WebSockets
io.on("connection", (socket) => {
  console.log("🔌 Cliente conectado:", socket.id);

  // 🟦 Unirse a sala
  socket.on("join-room", (roomCode, playerName) => {
    console.log(`👤 ${playerName} entró a la sala ${roomCode}`);

    const room = findRoom(roomCode);
    if (!room) {
      console.log("❌ Sala no encontrada");
      return;
    }

    const player = room.players.find((p) => p.name === playerName);
    if (!player) {
      console.log("❌ Jugador no encontrado en la sala:", playerName);
      return;
    }

    socket.join(roomCode);

    // Enviar lista actualizada al resto
    io.to(roomCode).emit("player-joined", player);
  });

  // 🟩 AÑADIDO: Cuando el host inicia partida → enviar roles a TODOS
  socket.on("start-game", (roomCode, gameData) => {
    console.log("🚀 Iniciando partida en sala:", roomCode);
    io.to(roomCode).emit("game-started", gameData);
  });

  // 🔻 Desconexión
  socket.on("disconnect", () => {
    console.log("❌ Cliente desconectado:", socket.id);
  });
});

// 7️ Arranque del servidor
const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`🚀 Servidor backend escuchando en http://localhost:${PORT}`);
});
