import { rolldown } from "rolldown";
import { writeFile } from "node:fs/promises";
import { isAbsolute } from "node:path";

// The Vercel runtime cannot require Nest 12 ESM from the CommonJS throttler.
// Supply its two Nest dependencies through native imports, keeping builtins native.
const bundle = await rolldown({
  input: "dist/main.js",
  external: (id) =>
    !isAbsolute(id) && !id.startsWith(".") && id !== "@nestjs/throttler",
});
await bundle.write({
  file: "dist/main.js",
  format: "esm",
  sourcemap: true,
  banner: `
    import * as nestCommon from "@nestjs/common";
    import * as nestCore from "@nestjs/core";
    import { createRequire } from "node:module";
    const nodeRequire = createRequire(import.meta.url);
    function require(id) {
      if (id === "@nestjs/common") return nestCommon;
      if (id === "@nestjs/core") return nestCore;
      return nodeRequire(id);
    }
  `,
});
await bundle.close();
await writeFile("dist/package.json", JSON.stringify({ type: "module" }));
