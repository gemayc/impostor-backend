// import { gameStates } from "../database/gameState.js";
// import { Room } from "../database/rooms.js";
// import { startGameService } from "../services/roleServices.js";

// export function startNextRound(room: Room) {
//   const gameState = gameStates.find(gs => gs.roomCode === room.code);

//   if (!gameState) {
//     return { error: "No hay partida activa en esta sala" };
//   }

//   // Subimos contador de ronda
//   gameState.round++;

//   // Resetear solo lo necesario:
//   gameState.realWord = "";
//   gameState.fakeWord = "";
//   gameState.impostorIds = [];
//   gameState.votes = {};
//   gameState.eliminatedPlayerId = undefined;
//   gameState.winner = undefined;

//   // **Volvemos a asignar roles y palabras**
//   return startGameService(room, 1); 
// }
import { gameStates } from "../database/gameState.js";
import { Room } from "../database/rooms.js";
import { startGameService } from "../services/roleServices.js";

// ✅ CORRECCIÓN: Se añade 'export' y se aceptan los nuevos parámetros
export function startNextRound(room: Room, numImpostors: number = 1, category: string = "todas") { 
  const gameState = gameStates.find(gs => gs.roomCode === room.code);

  if (!gameState) {
    return { error: "No hay partida activa en esta sala" };
  }

  // La lógica de reset se movió a startGameService para que maneje la actualización de estado.
  // Solo llamamos al servicio principal con los nuevos parámetros.
  // Esto sube la ronda y reasigna roles/palabra.
  
  // **Volvemos a asignar roles y palabras**
  return startGameService(room, numImpostors, category); 
}