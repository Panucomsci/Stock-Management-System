import { Router, type Router as ExpressRouter } from "express";
import * as provinceController from "./province.controller.js";

const router: ExpressRouter = Router();

router.get("/", provinceController.getProvinces);

export default router;