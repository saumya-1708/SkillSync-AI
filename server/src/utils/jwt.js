import jwt from "jsonwebtoken";

/**
 * Sign Access Token
 */
export const signAccessToken = (payload, options = {}) => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || "7d";

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign(payload, secret, {
    expiresIn,
    ...options,
  });
};

/**
 * Sign Refresh Token (Optional but Professional)
 */
export const signRefreshToken = (payload, options = {}) => {
  const secret = process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_REFRESH_EXPIRES_IN || "30d";

  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET is not defined");
  }

  return jwt.sign(payload, secret, {
    expiresIn,
    ...options,
  });
};

/**
 * Verify Token
 */
export const verifyToken = (token, type = "access") => {
  const secret =
    type === "refresh"
      ? process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET
      : process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT secret not defined");
  }

  return jwt.verify(token, secret);
};