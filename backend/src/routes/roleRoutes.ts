import { Router } from "express";
import { roleController } from "../controllers/roleController";

export const roleRoutes = Router();

roleRoutes.get("/", roleController.getRoles);
roleRoutes.post("/", roleController.createRole);