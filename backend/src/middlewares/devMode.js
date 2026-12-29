import ENV from "../utils/env.js"
import { arcjetProtection } from "./arcjetMiddleware.js"

export const arcjetProtectionMiddleware = (req, res, next) => {
  if (ENV.NODE_ENV !== 'development') {
    return arcjetProtection;
  }
  next();
}