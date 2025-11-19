import { Router } from "express";
import { startGameController } from "../contrrollers/gameController";
import { createPlayerWordController } from "../contrrollers/gameWordController";
import { createGameResultController } from "../contrrollers/gameResultController";

const router = Router();
//iniciar partida
router.post("/start", startGameController);

//obtener palabra del jugador
router.post("/word", createPlayerWordController);

router.post("/result", createGameResultController);

export default router;