import { type RequestHandler } from "express";

const notFoundHandler: RequestHandler = (req, res) => {
    res.status(404).json({
        status: "error",
        message: "Not found",
    });
};

export default notFoundHandler;
