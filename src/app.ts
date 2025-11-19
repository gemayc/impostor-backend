import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import roomRoutes from "./routes/roomRoutes"
import wordRoutes from "./routes/wordRoutes"
import { loadWords } from "./services/wordService.js";
import gameRoutes from "./routes/gameRoutes"
loadWords();// esto hay que ponerlo para cargar el json si no no aperecen las palabras


const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());
app.use("/api/rooms", roomRoutes)
app.use("/api/words", wordRoutes);

app.use("/api/game", gameRoutes); // /start y /word

app.get("/", (req, res) => {
  res.send("Servidor de Impostor funcionando!");
});

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});