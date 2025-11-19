import { Request, Response } from "express";
import { calculateResult } from "../services/gameResultService.js";

export function createGameResultController(req: Request, res: Response) {
  const { roomCode } = req.body;

  if (!roomCode) {
    return res.status(400).json({ error: "roomCode es obligatorio" });
  }

  const result = calculateResult(roomCode);

  if (result.error) {
    return res.status(400).json(result);
  }

  res.json(result);
}