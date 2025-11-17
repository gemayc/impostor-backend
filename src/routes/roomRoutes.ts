import { Router } from "express";
import { createRoomController, joinRoomController } from "../contrrollers/rommController";

const router = Router();

router.post("/create", createRoomController)
router.post("/join", joinRoomController)

export default router;