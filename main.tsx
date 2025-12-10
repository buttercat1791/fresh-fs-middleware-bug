import { App, staticFiles } from "fresh";
import { type State } from "./utils.ts";
// import { useSignal } from "@preact/signals";
// import Counter from "./islands/Counter.tsx";
import { Head } from "fresh/runtime";

export const app = new App<State>();

app.use(staticFiles());

// Pass a shared value from a middleware
app.use(async (ctx) => {
  ctx.state.shared = "hello";
  return await ctx.next();
});

app.use(async (ctx) => {
  console.log(`Request to ${ctx.req}`);
  return await ctx.next();
});

// this is the same as the /api/:name route defined via a file. feel free to delete this!
app.get("/api2/:name", (ctx) => {
  const name = ctx.params.name;
  return new Response(
    `Hello, ${name.charAt(0).toUpperCase() + name.slice(1)}!`,
  );
});

app.use((ctx) => {
  console.log(`Middleware: ${ctx.req.method} ${ctx.req.url}`);
  return ctx.next();
});

// App layout from routes/_app.tsx
app.layout("/", ({ Component }) => {
  return (
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>fresh-fs-middleware-bug</title>
      </head>
      <body>
        <Component />
      </body>
    </html>
  );
});

// Home page from routes/index.tsx
app.get(
  "/",
  (ctx) => {
    // const count = useSignal(3);
    console.log("Shared value " + ctx.state.shared);
    return ctx.render(
      <div class="px-4 py-8 mx-auto fresh-gradient min-h-screen">
        <Head>
          <title>Fresh counter</title>
        </Head>
        <div class="max-w-screen-md mx-auto flex flex-col items-center justify-center">
          <img
            class="my-6"
            src="/logo.svg"
            width="128"
            height="128"
            alt="the Fresh logo: a sliced lemon dripping with juice"
          />
          <h1 class="text-4xl font-bold">Welcome to Fresh</h1>
          <p class="my-4">
            Try updating this message in the
            <code class="mx-2">./main.tsx</code> file, and refresh.
          </p>
          {/*<Counter count={count} />*/}
        </div>
      </div>,
    );
  },
);

// API route from routes/api/[name].tsx
app.get("/api/:name", (ctx) => {
  const name = ctx.params.name;
  return new Response(
    `Hello, ${name.charAt(0).toUpperCase() + name.slice(1)}!`,
  );
});
