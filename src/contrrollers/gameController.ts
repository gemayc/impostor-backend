// import { Request, Response } from "express";
// import { findRoom } from "../services/roomService.js";
// import { startGameService } from "../services/roleServices.js";


// export function startGameController(req: Request, res: Response) {
//   const { roomCode, numImpostors} = req.body;

//   const room = findRoom(roomCode);
//   if (!room) {
//     return res.status(404).json({ error: "Sala no encontrada" });
//   }

//   const result = startGameService(room, numImpostors);
//   res.json(result);
// }
// src/contrrollers/gameController.ts

import { Request, Response } from "express";
import { findRoom } from "../services/roomService.js";
import { startGameService } from "../services/roleServices.js";


export function startGameController(req: Request, res: Response) {
  // ✅ CORREGIDO: Extraemos category
  const { roomCode, numImpostors, category } = req.body; 

  const room = findRoom(roomCode);
  if (!room) {
    return res.status(404).json({ error: "Sala no encontrada" });
  }

  // ✅ CORREGIDO: Pasamos category al servicio
  const result = startGameService(room, numImpostors, category); 
  
  if ("error" in result) {
    return res.status(400).json(result);
  }
  
  res.json(result);
}