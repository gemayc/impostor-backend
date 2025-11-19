// src/services/roomDataService.ts

import { rooms } from "../database/rooms.js";

export function getRoomData(roomCode: string) {
  const room = rooms.find(r => r.code === roomCode);

  if (!room) {
    return { error: "Sala no encontrada" };
  }

  // Asumiendo que el host es el primer jugador en la lista
  const host = room.players[0];

  return {
    code: room.code,
    players: room.players,
    hostId: host ? host.id : null,
  };
}