
import { Router, type Router as ExpressRouter } from "express";
import * as authController from "./auth.controller.js";

const router: ExpressRouter = Router();

router.post("/login", authController.login);

export default router;
