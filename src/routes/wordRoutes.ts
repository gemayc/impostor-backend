import { Router } from "express";
import { getCategoriesController,getRandomWordController,getWordsByCategoryController,addWordController } from "../contrrollers/wordController";

const router = Router();

router.get("/categories", getCategoriesController);
router.get("/:category", getWordsByCategoryController);
router.get("/", getRandomWordController);
router.post("/", addWordController);

export default router;