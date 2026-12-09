import type { RequestHandler } from "express";
import type { Redis } from "ioredis";
import { envVariables } from "../configs/env.config.js";
import { redisConnection } from "../configs/redis.config.js";
import { ApiError } from "../utils/api-output.util.js";

// Atomically increments the counter and sets its expiry on the first hit.
const INCREMENT_SCRIPT = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[1])
end
return current
`;

type RedisEvaluator = Pick<Redis, "eval">;

export const createSubmissionRateLimiter = (
  redis: RedisEvaluator = redisConnection,
  windowSeconds: number = envVariables.SUBMISSION_RATE_LIMIT_WINDOW_SECONDS,
  max: number = envVariables.SUBMISSION_RATE_LIMIT_MAX,
): RequestHandler => {
  return async (req, _res, next) => {
    try {
      const key = `rate-limit:submissions:${req.ip ?? "unknown"}`;
      const count = Number(
        await redis.eval(INCREMENT_SCRIPT, 1, key, String(windowSeconds)),
      );
      if (count > max) {
        next(
          new ApiError(
            429,
            "Too many submissions. Please wait a moment and try again.",
          ),
        );
        return;
      }
      next();
    } catch (error) {
      next(error);
    }
  };
};
