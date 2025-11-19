import { gameStates } from "../database/gameState.js";

export function resetGame(roomCode: string) {
  const index = gameStates.findIndex(gs => gs.roomCode === roomCode);

  if (index === -1) {
    return { error: "No hay partida activa para esta sala" };
  }

  // Eliminar el estado de la partida
  gameStates.splice(index, 1);

  return {
    message: "La partida ha sido reseteada correctamente"
  };
}
