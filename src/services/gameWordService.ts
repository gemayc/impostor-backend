// // // src/services/wordService.ts

// import fs from "fs"
// import path from "path"
// import { WordData } from "../interfaces/Word"

// let wordData: WordData;

// //Cargar palabras de Json
// export function loadWords(){
//     const filePath = path.resolve("src/data/words.json");
//   const fileContent = fs.readFileSync(filePath, "utf8");
//   wordData = JSON.parse(fileContent);
// }

// // 2. Obtener todas las categorías
// export function serviceGetCategories(): string[] {
//   return wordData.categories.map(c => c.name);
// }

// // 3. Obtener palabras de una categoría
// export function serviceGetWordsByCategory(category: string): string[] {
//   const cat = wordData.categories.find(c => c.name === category);
//   return cat ? cat.words : [];
// }

// // 4. Obtener palabra aleatoria (de todas las categorías)
// export function serviceGetRandomWord(): string {
//   const allWords = wordData.categories.flatMap(c => c.words);
//   return allWords[Math.floor(Math.random() * allWords.length)];
// }

// // ✅ NUEVA FUNCIÓN: Obtener palabra aleatoria por categoría
// export function serviceGetRandomWordByCategory(category: string): string | null {
//   if (category === "todas") {
//     return serviceGetRandomWord();
//   }
  
//   const words = serviceGetWordsByCategory(category);
//   if (words.length === 0) {
//     return null; // O fallback a todas
//   }

//   return words[Math.floor(Math.random() * words.length)];
// }

// // 5. Añadir palabra nueva
// export function serviceAddWord(category: string, word: string) {
//   const cat = wordData.categories.find(c => c.name === category);

//   if (cat) {
//     cat.words.push(word);
//   } else {
//     wordData.categories.push({
//       name: category,
//       words: [word]
//     });
//   }

//   saveWords();
// }

// // Guardar JSON
// function saveWords() {
//   const filePath = path.resolve("src/data/words.json");
//   fs.writeFileSync(filePath, JSON.stringify(wordData, null, 2));
// }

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