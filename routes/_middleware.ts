import { define } from "../utils.ts";

const loggerMiddleware = define.middleware(async (ctx) => {
  console.log(`Request to ${ctx.req}`);
  return await ctx.next();
});

export default [loggerMiddleware];
