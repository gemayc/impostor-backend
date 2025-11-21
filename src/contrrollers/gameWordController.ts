import { Request,Response } from "express";
import { getPlayerWord } from "../services/gameWordService.js";


export function createPlayerWordController(req: Request, res: Response) {
  const { roomCode, playerId } = req.body;

  if (!roomCode || !playerId) {
    return res.status(400).json({ error: "roomCode y playerId son obligatorios" });
  }

  const result = getPlayerWord(roomCode, playerId);

  if (result.error) {
    return res.status(404).json(result);
  }

  res.json(result);
}
