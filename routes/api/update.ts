import { define } from "../../utils.ts";

export default define.handlers({
  async POST(ctx) {
    const data = await ctx.req.json();
    const newValue = data.value || "Updated value";

    // Update the shared state
    ctx.state.shared = newValue;

    return Response.json({
      success: true,
      value: newValue,
    });
  },
});
