import { Room } from "../database/rooms";
import { gameStates, GameState } from "../database/gameState";
import { serviceGetRandomWord } from "./wordService.js";

/**
 * Inicia la partida:
 * - Elegir la palabra real
 * - Elegir varios impostores al azar
 * - Asignar roles a jugadores
 * - Crear el estado de la partida (gameState)
 */
export function startGameService(room: Room, numImpostors: number = 1) {

  // LIMITACIÓN: No podemos tener más impostores que jugadores
  if (numImpostors >= room.players.length) {
    numImpostors = room.players.length - 1; 
  }

  // 1) Elegimos palabra real de forma aleatoria
  const realWord = serviceGetRandomWord();

  // 2) Creamos lista de índices de jugadores (0,1,2,3,...)
  const playerIndices = room.players.map((_, index) => index);

  // 3) Mezclamos los índices (Fisher-Yates shuffle)
  for (let i = playerIndices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [playerIndices[i], playerIndices[j]] = [playerIndices[j], playerIndices[i]];
  }

  // 4) Elegimos los primeros X índices como impostores
  const impostorIndices = playerIndices.slice(0, numImpostors);

  // 5) Obtenemos los jugadores impostores
  const impostorPlayers = impostorIndices.map(i => room.players[i]);

  // 6) Asignamos roles a todos los jugadores
  room.players.forEach((player, index) => {
    if (impostorIndices.includes(index)) {
      player.role = "impostor";
    } else {
      player.role = "normal";
    }
  });

  // 7) Palabra falsa para impostores (más adelante la mejoraremos)
  const fakeWord = "Impostor";

  // 8) Creamos el estado de la partida (gameState)
  const gameState: GameState = {
    roomCode: room.code,
    realWord,
    fakeWord,
    impostorIds: impostorPlayers.map(p => p.id),
    votes: {},
    round: 1,             // 👈 nueva propiedad
    history: []           // 👈 historial vacío
  };

  // 9) Guardamos el estado en la lista global
  gameStates.push(gameState);

  // 10) Devolvemos datos al frontend
  return {
    roomCode: room.code,
    realWord,
    fakeWord,
    impostorIds: impostorPlayers.map(p => p.id)
  };
}
