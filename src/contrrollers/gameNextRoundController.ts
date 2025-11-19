import { Request, Response } from "express";
import { findRoom } from "../services/roomService.js";
import { startNextRound } from "../services/gameNextRoundService.js";

export function createNextRoundController(req: Request, res: Response) {
  const { roomCode } = req.body;

  const room = findRoom(roomCode);
  if (!room) {
    return res.status(404).json({ error: "Sala no encontrada" });
  }

  const result = startNextRound(room);
  if ("error" in result) {
  return res.status(400).json(result);
}

  res.json(result);
}
