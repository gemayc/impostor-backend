export interface GameState {
  roomCode: string;                // A qué sala pertenece
  realWord: string;                // palabra real del juego
  fakeWord: string;                // palabra del impostor
  impostorIds: string[];            // una lista de impostores // quién es el impostor
  votes: Record<string, string>;   // quién vota → a quién vota
  eliminatedPlayerId?: string;   // jugador expulsado
  winner?: "impostors" | "crewmates"; // ganador
  //rondas múltiples
  round: number;
  startingPlayerId?: string; 
  history: {
    round: number;
    eliminatedPlayerId: string | null;
    winner: "impostors" | "crewmates";
  }[];
}

export const gameStates: GameState[] = [];