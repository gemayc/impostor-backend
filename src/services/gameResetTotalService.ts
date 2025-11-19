import { gameStates } from "../database/gameState.js";

export function resetGameTotal(roomCode: string) {
  const index = gameStates.findIndex(gs => gs.roomCode === roomCode);

  if (index === -1) {
    return { error: "No hay partida activa en esta sala" };
  }

  // Borrar el estado de la partida COMPLETO
  gameStates.splice(index, 1);

  return {
    message: "Partida completamente reseteada"
  };
}
