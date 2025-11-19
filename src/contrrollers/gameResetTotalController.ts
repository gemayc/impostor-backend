import { Request, Response } from "express";
import { resetGameTotal } from "../services/gameResetTotalService.js";

export function resetGameTotalController(req: Request, res: Response) {
  const { roomCode } = req.body;

  const result = resetGameTotal(roomCode);

  if ("error" in result) {
    return res.status(404).json(result);
  }

  res.json(result);
}
