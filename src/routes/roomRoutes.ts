import { Router } from "express";
import { createRoomController, joinRoomController } from "../contrrollers/rommController";
import { getRoomDataController } from "../contrrollers/roomDataController";

const router = Router();

router.post("/create", createRoomController)
router.post("/join", joinRoomController)
router.get("/:roomCode", getRoomDataController);

export default router;