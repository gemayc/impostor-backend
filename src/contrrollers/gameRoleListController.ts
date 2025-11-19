// src/contrrollers/gameRoleListController.ts

import { Request, Response } from "express";
import { getGameRoles } from "../services/gameRoleListService.js";

export function getGameRoleListController(req: Request, res: Response) {
  const { roomCode } = req.params;

  const result = getGameRoles(roomCode);

  if ("error" in result) {
    return res.status(404).json(result);
  }

  res.json(result);
}