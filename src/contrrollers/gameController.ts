import { Request, Response } from "express";
import { findRoom } from "../services/roomService.js";
import { startGameService } from "../services/roleServices.js";


export function startGameController(req: Request, res: Response) {
  const { code, numImpostors } = req.body;

  const room = findRoom(code);
  if (!room) {
    return res.status(404).json({ error: "Sala no encontrada" });
  }

  const result = startGameService(room, numImpostors);
  res.json(result);
}
