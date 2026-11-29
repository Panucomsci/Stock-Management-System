import express, { type Express } from "express";
import cors from "cors";
import healthRouter from "./routes/health.routes.js";
import errorHandler from "./middleware/error.middleware.js";
import notFoundHandler from "./middleware/not-found.middleware.js";
import { authenticate } from "./middleware/auth.middleware.js";

import authRoutes from "./modules/auth/auth.routes.js";
import carRoutes from "./modules/cars/car.routes.js";
import carCatalogRoutes from "./modules/cars/catalog/catalog.routes.js";
import provinceRoutes from "./modules/provinces/province.routes.js";

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";

const app: Express = express();

const allowedOrigins = [
    "http://localhost:5173",
];

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use("/documentation", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(healthRouter);

app.use("/api/auth", authRoutes);
app.use("/api/cars", authenticate, carRoutes);
app.use("/api/catalog", authenticate, carCatalogRoutes);
app.use("/api/provinces", provinceRoutes);

app.use(errorHandler);
app.use(notFoundHandler);

export default app;