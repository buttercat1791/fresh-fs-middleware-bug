import { define } from "../utils.ts";

define.middleware(async (ctx) => {
  console.log(`Request to ${ctx.req}`);
  return await ctx.next();
});
