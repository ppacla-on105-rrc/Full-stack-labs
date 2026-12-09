import type { Request, Response } from "express";
import { employeeService } from "../services/employeeService";

export const employeeController = {
  getEmployees(_request: Request, response: Response): void {
    response.status(200).json(employeeService.getEmployees());
  },

  getDepartments(_request: Request, response: Response): void {
    response.status(200).json(employeeService.getDepartments());
  },

  createEmployee(request: Request, response: Response): void {
    const result = employeeService.createEmployee(request.body);

    if (!result.success) {
      response.status(400).json(result);
      return;
    }

    response.status(201).json(result);
  },
};