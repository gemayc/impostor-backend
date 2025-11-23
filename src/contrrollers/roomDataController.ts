// import { Request, Response } from "express";
// import { getRoomData } from "../services/roomDataService.js";

// export function getRoomDataController(req: Request, res: Response) {
//   const { roomCode } = req.params;

//   const result = getRoomData(roomCode);

//   if ("error" in result) {
//     return res.status(404).json(result);
//   }

//   res.json(result);
// }

import { Request, Response } from "express";
import { findRoom } from "../services/roomService.js";

export function getRoomDataController(req: Request, res: Response) {
  const { roomCode } = req.params;

  const room = findRoom(roomCode);

  if (!room) {
    return res.status(404).json({ error: "Sala no encontrada" });
  }

  return res.json(room);
}
