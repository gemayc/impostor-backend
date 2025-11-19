import { Request, Response } from "express";
import { findRoom } from "../services/roomService.js";
import { startGameService } from "../services/roleServices.js";


export function startGameController(req: Request, res: Response) {
  const { roomCode, numImpostors } = req.body;

  const room = findRoom(roomCode);
  if (!room) {
    return res.status(404).json({ error: "Sala no encontrada" });
  }

  const result = startGameService(room, numImpostors);
  res.json(result);
}
