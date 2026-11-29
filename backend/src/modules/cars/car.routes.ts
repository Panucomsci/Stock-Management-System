import { Router, type Router as ExpressRouter } from "express";

import * as carController from "./car.controller.js";
import * as carHistoryController from "./car-history.controller.js";

const router: ExpressRouter = Router();

router.get("/", carController.getAllCars);
router.get("/:id/history", carHistoryController.getCarHistoryByCarId);
router.get("/:id", carController.getCarById);
router.post("/", carController.createCar);
router.put("/:id", carController.updateCar);
router.delete("/:id", carController.deleteCar);

export default router;