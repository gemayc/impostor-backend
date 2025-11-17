import { json } from "stream/consumers";
import { Request, Response } from "express";
import { createRoomService, addPlayerToRoomService } from "../services/roomService.js";


export function createRoomController(req: Request, res: Response) {
  const room = createRoomService();
  return res.json(room);
}

export function joinRoomController (req: Request, res: Response) {
    const {code, name} = req.body

 if (!code || !name) {
    return res.status(400).json({ error: "Código y nombre requeridos" });
  }

  const player = addPlayerToRoomService (code, name);
  
  if (!player) {
    return res.status(404).json({ error: "Sala no encontrada" });
  }
  return res.json({message: "Jugador añadido correctamente", player})

};