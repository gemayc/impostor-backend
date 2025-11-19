import { Router } from "express";
import { startGameController } from "../contrrollers/gameController";
import { createPlayerWordController } from "../contrrollers/gameWordController";
import { createGameResultController } from "../contrrollers/gameResultController";
import { votePlayerController } from "../contrrollers/gameVoteController";
import { resetGameController } from "../contrrollers/gameResetController";
import { createNextRoundController } from "../contrrollers/gameNextRoundController";
import { getGameHistoryController } from "../contrrollers/gameHistoryController";
import { endGameController } from "../contrrollers/gameEndController"; 
import { resetGameTotalController } from "../contrrollers/gameResetTotalController";

import { getGameRoleListController } from "../contrrollers/gameRoleListController"


const router = Router();
//iniciar partida
router.post("/start", startGameController);

//obtener palabra del jugador
router.post("/word", createPlayerWordController);

router.get("/roles/:roomCode", getGameRoleListController);

router.post("/result", createGameResultController);

router.post("/vote", votePlayerController);


router.post("/reset", resetGameController);

router.post("/next-round", createNextRoundController);

router.get("/history/:roomCode", getGameHistoryController);

router.post("/end", endGameController);

router.post("/reset-total", resetGameTotalController);






export default router;