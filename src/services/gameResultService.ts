import { gameStates } from "../database/gameState.js";
import { findRoom } from "./roomService.js";

export function calculateResult(roomCode: string) {
  // 1. Buscar el estado de la partida
  const gameState = gameStates.find(gs => gs.roomCode === roomCode);
  if (!gameState) return { error: "Partida no encontrada" };

  const votes = gameState.votes;

  // 2. Contar votos por jugador
  const voteCounts: Record<string, number> = {};

  Object.values(votes).forEach((votedPlayerId) => {
    voteCounts[votedPlayerId] = (voteCounts[votedPlayerId] || 0) + 1;
  });

  // 3. Encontrar al jugador más votado
  let eliminatedPlayerId = null;
  let maxVotes = 0;

  for (const playerId in voteCounts) {
    if (voteCounts[playerId] > maxVotes) {
      maxVotes = voteCounts[playerId];
      eliminatedPlayerId = playerId;
    }
  }

  if (!eliminatedPlayerId) {
    return { error: "Nadie fue votado" };
  }

  gameState.eliminatedPlayerId = eliminatedPlayerId;

  // 4. Saber si era impostor
  const isImpostor = gameState.impostorIds.includes(eliminatedPlayerId);

  // 5. Determinar ganador
  if (isImpostor) {
    gameState.winner = "crewmates"; // inocentes ganan
  } else {
    gameState.winner = "impostors"; // impostores ganan
  }
   gameState.history.push({
  round: gameState.round,
  eliminatedPlayerId,
  winner: gameState.winner
});


  // 6. Respuesta final
  return {
    eliminatedPlayerId,
    isImpostor,
    winner: gameState.winner
  };
}
