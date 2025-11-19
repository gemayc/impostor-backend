// src/services/gameRoleListService.ts

import { gameStates } from "../database/gameState.js";
import { rooms } from "../database/rooms.js";

export function getGameRoles(roomCode: string) {
  // 1. Buscar el estado de juego
  const gameState = gameStates.find(gs => gs.roomCode === roomCode);
  if (!gameState) {
    return { error: "Partida no encontrada. ¿Ha iniciado el juego?" };
  }

  // 2. Buscar la sala (para obtener la lista de jugadores)
  const room = rooms.find(r => r.code === roomCode);
  if (!room) {
    return { error: "Sala no encontrada" };
  }

  // 3. Mapear jugadores con sus roles y palabras
  const playersWithRoles = room.players.map(player => {
    const isImpostor = gameState.impostorIds.includes(player.id);
    
    return {
      id: player.id,
      name: player.name,
      role: isImpostor ? "impostor" : "ciudadano",
      word: isImpostor ? gameState.fakeWord : gameState.realWord
    };
  });

  return { players: playersWithRoles };
}