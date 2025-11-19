import { Router } from "express";
import { startGameController } from "../contrrollers/gameController";
import { createPlayerWordController } from "../contrrollers/gameWordController";

const router = Router();
//iniciar partida
router.post("/start", startGameController);

//obtener palabra del jugador
router.post("/word", createPlayerWordController);

export default router;