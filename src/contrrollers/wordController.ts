import { Request, Response } from "express";
import {serviceGetCategories, serviceGetWordsByCategory, serviceGetRandomWord, serviceAddWord} from "../services/wordService.js";

 //GET /api/words/categories
export function getCategoriesController(req: Request, res: Response) {
  const categories = serviceGetCategories();
  res.json(categories);
}

// GET /api/words/:category
export function getWordsByCategoryController(req: Request, res: Response) {
  const { category } = req.params;
  const words = serviceGetWordsByCategory(category);
  res.json(words);
}

//GET /api/words obter una palabra
export function getRandomWordController(req: Request, res: Response) {
  const word = serviceGetRandomWord();
  res.json({ word });
}

// POST /api/words
export function addWordController(req: Request, res: Response) {
  const { category, word } = req.body;

  if (!category || !word) {
    return res.status(400).json({ error: "Faltan datos: category y word" });
  }

  serviceAddWord(category, word);
  res.json({ message: "Palabra añadida correctamente" });
}