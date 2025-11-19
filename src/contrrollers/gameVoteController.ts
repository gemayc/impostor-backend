import { Request, Response } from "express";
import { votePlayer } from "../services/gameVoteService.js";

export function votePlayerController(req: Request, res: Response) {
  const { roomCode, voterId, targetId } = req.body;

  if (!roomCode || !voterId || !targetId) {
    return res.status(400).json({ error: "roomCode, voterId y targetId son obligatorios" });
  }

  const result = votePlayer(roomCode, voterId, targetId);

  if (result.error) {
    return res.status(400).json(result);
  }

  res.json(result);
}
