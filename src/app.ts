import express from "express";
import cors from "cors";
import roomRoutes from "./routes/roomRoutes"


const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.VITE_URL,
  credentials: true
}));
app.use(express.json());
app.use("/api/rooms", roomRoutes)

app.get("/", (req, res) => {
  res.send("Servidor de Impostor funcionando!");
});

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});