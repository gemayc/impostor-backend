import { gameStates } from "../database/gameState.js";

export function getGameHistory(roomCode: string) {
  const gameState = gameStates.find(gs => gs.roomCode === roomCode);

  if (!gameState) {
    return { error: "No hay partida activa en esta sala" };
  }

  return {
    roomCode,
    currentRound: gameState.round,
    history: gameState.history
  };
}
