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

// // ✅ CORRECCIÓN: Se añade 'export' para resolver el error de compilación.
// export function serviceGetRandomWordByCategory(category: string): string | null { 
//   if (category === "todas") {
//     return serviceGetRandomWord();
//   }
  
//   const words = serviceGetWordsByCategory(category);
//   if (words.length === 0) {
//     return null; 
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

import fs from "fs";
import path from "path";
import { WordData } from "../interfaces/Word";

let wordData: WordData;

// Cargar palabras de JSON
export function loadWords() {
  // Detectar si estamos en producción (dist) o en desarrollo (src)
  const filePath = path.join(__dirname, "..", "data", "words.json");

  const fileContent = fs.readFileSync(filePath, "utf8");
  wordData = JSON.parse(fileContent);
}

// Obtener todas las categorías
export function serviceGetCategories(): string[] {
  return wordData.categories.map(c => c.name);
}

// Obtener palabras por categoría
export function serviceGetWordsByCategory(category: string): string[] {
  const cat = wordData.categories.find(c => c.name === category);
  return cat ? cat.words : [];
}

// Palabra aleatoria
export function serviceGetRandomWord(): string {
  const allWords = wordData.categories.flatMap(c => c.words);
  return allWords[Math.floor(Math.random() * allWords.length)];
}

// Aleatoria por categoría
export function serviceGetRandomWordByCategory(category: string): string | null { 
  if (category === "todas") {
    return serviceGetRandomWord();
  }
  
  const words = serviceGetWordsByCategory(category);
  if (words.length === 0) {
    return null; 
  }

  return words[Math.floor(Math.random() * words.length)];
}

// Añadir palabra
export function serviceAddWord(category: string, word: string) {
  const cat = wordData.categories.find(c => c.name === category);

  if (cat) {
    cat.words.push(word);
  } else {
    wordData.categories.push({
      name: category,
      words: [word]
    });
  }

  saveWords();
}

// Guardar JSON
function saveWords() {
  // Mismo sistema: escribir siempre en dist/data
  const filePath = path.join(__dirname, "..", "data", "words.json");
  fs.writeFileSync(filePath, JSON.stringify(wordData, null, 2));
 
}
