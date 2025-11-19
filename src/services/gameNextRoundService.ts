import { gameStates } from "../database/gameState.js";
import { Room } from "../database/rooms.js";
import { startGameService } from "../services/roleServices.js";

export function startNextRound(room: Room) {
  const gameState = gameStates.find(gs => gs.roomCode === room.code);

  if (!gameState) {
    return { error: "No hay partida activa en esta sala" };
  }

  // Subimos contador de ronda
  gameState.round++;

  // Resetear solo lo necesario:
  gameState.realWord = "";
  gameState.fakeWord = "";
  gameState.impostorIds = [];
  gameState.votes = {};
  gameState.eliminatedPlayerId = undefined;
  gameState.winner = undefined;

  // **Volvemos a asignar roles y palabras**
  return startGameService(room, 1); 
}
