import type { Request, Response, NextFunction } from "express";
import { supabase } from "../db/supabase.js";
import { AppError } from "./errorHandler.js";

export const requireAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    next(new AppError(401, "UNAUTHORIZED", "Missing or invalid authorization header"));
    return;
  }

  const token = authHeader.slice(7);
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    next(new AppError(401, "UNAUTHORIZED", "Invalid or expired token"));
    return;
  }

  req.user = data.user;
  next();
};

export {};

declare module "express-serve-static-core" {
  interface Request {
    user: import("@supabase/supabase-js").User;
  }
}
