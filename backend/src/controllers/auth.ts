import type { Request, Response } from "express";
import * as authService from "../services/auth/index.js";

export const register = async (req: Request, res: Response): Promise<void> => {
  const result = await authService.register(req.body);
  res.status(201).json(result);
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const result = await authService.login(req.body);
  res.status(200).json(result);
};

export const logout = async (_req: Request, res: Response): Promise<void> => {
  await authService.logout();
  res.status(204).send();
};

export const getMe = async (req: Request, res: Response): Promise<void> => {
  const user = await authService.getUserById(req.user.id);
  res.json({ data: user });
};
