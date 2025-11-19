import { gameStates } from "../database/gameState.js";
import { findRoom } from "./roomService.js";//  esto era buscar la sala



export function getPlayerWord(roomCode: string, playerId: string) {
  // 1. Buscar sala
  const room = findRoom(roomCode);
  if (!room) return { error: "Sala no encontrada" };

  // 2. Buscar player
  const player = room.players.find(p => p.id === playerId);
  if (!player) return { error: "Jugador no encontrado" };

  // 3. Buscar gameState (la partida) de la sala
  const gameState = gameStates.find(gs => gs.roomCode === roomCode);
  if (!gameState) return { error: "Partida no encontrada" };

  // 4. Saber si es impostor
  const isImpostor = gameState.impostorIds.includes(playerId);

  return {
    role: isImpostor ? "impostor" : "normal",
    word: isImpostor ? gameState.fakeWord : gameState.realWord
  };
}
