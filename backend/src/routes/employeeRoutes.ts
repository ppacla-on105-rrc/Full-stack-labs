import { Router } from "express";
import { employeeController } from "../controllers/employeeController";

export const employeeRoutes = Router();

employeeRoutes.get("/", employeeController.getEmployees);
employeeRoutes.post("/", employeeController.createEmployee);
employeeRoutes.get("/departments", employeeController.getDepartments);