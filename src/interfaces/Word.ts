export interface WordCategory {
  name: string;      // Nombre de la categoría (animales, comida…)
  words: string[];   // Palabras dentro de la categoría
}

export interface WordData {
  categories: WordCategory[];
}