import jwt, {
  JsonWebTokenError,
  NotBeforeError,
  type JwtPayload,
} from "jsonwebtoken";

export const AUTH_COOKIE_NAME = "foundry_token";
export const AUTH_TOKEN_TTL_SECONDS = 8 * 60 * 60;

export type AuthTokenClaims = {
  sub: string;
  name: string;
  ContactNo: string;
  email: string;
};

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || new TextEncoder().encode(secret).length < 32) {
    throw new Error("JWT_SECRET must be configured with at least 32 bytes.");
  }
  return secret;
}

export function createAuthToken(user: {
  id: string;
  name: string;
  ContactNo: string;
  email: string;
}): string {
  return jwt.sign(
    { name: user.name, ContactNo: user.ContactNo, email: user.email },
    getJwtSecret(),
    { algorithm: "HS256", subject: user.id, expiresIn: AUTH_TOKEN_TTL_SECONDS },
  );
}

export function verifyAuthToken(token: string): AuthTokenClaims | null {
  let payload: string | JwtPayload;
  try {
    payload = jwt.verify(token, getJwtSecret(), { algorithms: ["HS256"] });
  } catch (cause) {
    if (cause instanceof JsonWebTokenError || cause instanceof NotBeforeError) {
      return null;
    }
    throw cause;
  }
  if (typeof payload === "string") return null;

  const claims = payload as JwtPayload & Partial<AuthTokenClaims>;
  if (
    typeof claims.sub !== "string" ||
    typeof claims.name !== "string" ||
    typeof claims.ContactNo !== "string" ||
    typeof claims.email !== "string"
  ) {
    return null;
  }

  return {
    sub: claims.sub,
    name: claims.name,
    ContactNo: claims.ContactNo,
    email: claims.email,
  };
}
