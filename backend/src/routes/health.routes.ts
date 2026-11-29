import { Router, type Router as ExpressRouter } from "express";

const router: ExpressRouter = Router();

router.get("/health", (req, res) => {
    res.json({
        status: "ok",
    });
});

router.get("/error-test", (req, res) => {
    throw new Error("Test error");
});

export default router;