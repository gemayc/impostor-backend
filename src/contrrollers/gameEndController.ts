import { Request, Response } from "express";
import { endGame } from "../services/gameEndService.js";

export function endGameController(req: Request, res: Response) {
  const { roomCode } = req.body;

  const result = endGame(roomCode);

  if ("error" in result) {
    return res.status(404).json(result);
  }

  res.json(result);
}
