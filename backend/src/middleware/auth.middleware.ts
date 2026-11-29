
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
    sub: string;
    role: "ADMIN" | "STAFF";
}

export function authenticate(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    try {
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            res.status(401).json({
                success: false,
                message: "Authentication required",
            });
            return;
        }

        const token = authorization.split(" ")[1];

        if (!token) {
            res.status(401).json({
                success: false,
                message: "Invalid token",
            });
            return;
        }

        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("Missing JWT_SECRET");
        }

        const decoded = jwt.verify(token, secret);

        if (
            typeof decoded === "string" ||
            typeof decoded.sub !== "string" ||
            !["ADMIN", "STAFF"].includes(decoded.role as string)
        ) {
            res.status(401).json({
                success: false,
                message: "Invalid token payload",
            });
            return;
        }

        req.user = {
            id: decoded.sub,
            role: decoded.role as JwtPayload["role"],
        };

        next();
    } catch {
        res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }
}
