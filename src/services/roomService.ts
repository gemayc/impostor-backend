import { rooms, Room, Player } from "../database/rooms.js";

// Generar código aleatorio
export function generateRoomCode(): string {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";

  for (let i = 0; i < 6; i++) {
    code += characters[Math.floor(Math.random() * characters.length)];
  }

  return code;
}

// Crear sala
// export function createRoomService(): Room {
//   const code = generateRoomCode();
//   const newRoom: Room = { code, players: [], hostId: undefined as any  };
//   rooms.push(newRoom);
//   return newRoom;
// }
export function createRoomService(): Room {
  const code = generateRoomCode();

  const newRoom: Room = { 
    code, 
    players: [],
    hostId: ""   // 👉 lo rellenamos al añadir el primer jugador
  };

  rooms.push(newRoom);
  return newRoom;
}

// Buscar sala
export function findRoom(code: string): Room | undefined {
  return rooms.find(room => room.code === code);
}

// Añadir jugador
export function addPlayerToRoomService(code: string, name: string): Player | null {
  const room = findRoom(code);
  if (!room) return null;

  const newPlayer: Player = {
    id: crypto.randomUUID(),
    name
  };

  room.players.push(newPlayer);
  if (!room.hostId) {
    room.hostId = newPlayer.id;
  }
  return newPlayer;
}
