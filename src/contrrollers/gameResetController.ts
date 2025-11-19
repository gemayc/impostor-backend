import { Request, Response } from "express";
import { resetGame } from "../services/gameResetService.js";

export function resetGameController(req: Request, res: Response) {
  const { roomCode } = req.body;

  if (!roomCode) {
    return res.status(400).json({ error: "roomCode es obligatorio" });
  }

  const result = resetGame(roomCode);

  if (result.error) {
    return res.status(400).json(result);
  }

  res.json(result);
}
