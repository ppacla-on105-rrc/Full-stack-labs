import type { Request, Response } from "express";
import { roleService } from "../services/roleService";

export const roleController = {
  getRoles(_request: Request, response: Response): void {
    response.status(200).json(roleService.getRoles());
  },

  createRole(request: Request, response: Response): void {
    const result = roleService.createRole(request.body);

    if (!result.success) {
      response.status(400).json(result);
      return;
    }

    response.status(201).json(result);
  },
};