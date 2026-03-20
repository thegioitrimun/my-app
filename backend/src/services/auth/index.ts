import { z } from "zod";
import { supabaseAdmin, supabase } from "../../db/supabase.js";
import { AppError } from "../../middlewares/errorHandler.js";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().min(1).max(100).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const register = async (body: unknown) => {
  const { email, password, fullName } = registerSchema.parse(body);

  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });

  if (error || !data.user) {
    throw new AppError(400, "REGISTRATION_FAILED", error?.message ?? "Registration failed");
  }

  return { data: { id: data.user.id, email: data.user.email } };
};

export const login = async (body: unknown) => {
  const { email, password } = loginSchema.parse(body);

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error || !data.session) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");
  }

  return {
    data: {
      user: { id: data.user.id, email: data.user.email },
      session: {
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        expiresAt: data.session.expires_at,
      },
    },
  };
};

export const logout = async () => {
  const { error } = await supabase.auth.signOut({ scope: "global" });
  if (error) {
    throw new AppError(500, "LOGOUT_FAILED", error.message);
  }
};

export const getUserById = async (userId: string) => {
  const { data, error } = await supabaseAdmin.auth.admin.getUserById(userId);

  if (error || !data.user) {
    throw new AppError(404, "USER_NOT_FOUND", "User not found");
  }

  return {
    id: data.user.id,
    email: data.user.email,
    fullName: data.user.user_metadata?.full_name ?? null,
    createdAt: data.user.created_at,
  };
};
