import { expressjwt } from "express-jwt";
import jwksRsa from "jwks-rsa";
import config from "config";

//check if token is valid
export const authenticate = expressjwt({
  secret: jwksRsa.expressJwtSecret({
    jwksUri: config.get("auth.jwks_uri"),
    cache: true,
    rateLimit: true,
  }),
  algorithms: ["RS256"],
  getToken(req) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.split(" ")[1] !== undefined) {
      const token = authHeader.split(" ")[1];

      if (token) {
        return token;
      }
    }
    const { accessToken } = req.cookies;
    return accessToken;
  },
});
