import { Request, Response } from "express";
import { getGameHistory } from "../services/gameHistoryService.js";

export function getGameHistoryController(req: Request, res: Response) {
  const { roomCode } = req.params;

  const result = getGameHistory(roomCode);

  if ("error" in result) {
    return res.status(404).json(result);
  }

  res.json(result);
}
