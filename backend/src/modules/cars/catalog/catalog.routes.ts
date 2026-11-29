import { Router, type Router as ExpressRouter } from "express";

import * as carCatalogController from "./catalog.controller.js";
import { authorize } from "../../../middleware/authorize.middleware.js";

const router: ExpressRouter = Router();

router.get("/brands", carCatalogController.getBrands);
router.post("/brands", authorize("ADMIN"), carCatalogController.createBrand);
router.put("/brands/:id", authorize("ADMIN"), carCatalogController.updateBrand);
router.delete("/brands/:id", authorize("ADMIN"), carCatalogController.deleteBrand);

router.get("/models", carCatalogController.getModels);
router.post("/models", authorize("ADMIN"), carCatalogController.createModel);
router.put("/models/:id", authorize("ADMIN"), carCatalogController.updateModel);
router.delete("/models/:id", authorize("ADMIN"), carCatalogController.deleteModel);

export default router;