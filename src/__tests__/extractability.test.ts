import { test } from "bun:test";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { assertSeam } from "@bounded-systems/seam-check";

const SRC = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// The MCP projection sits on three things only: verbspec (the registry it is
// handed), the official MCP SDK, and zod. The harness proves those edges and
// that prod files hold no ambient authority.
test("@bounded-systems/verbspec-mcp upholds its seam claim", () => {
  assertSeam({
    root: SRC,
    prod: [
      "@bounded-systems/verbspec",
      "@modelcontextprotocol/sdk/server/mcp.js",
      "@modelcontextprotocol/sdk/server/stdio.js",
      "@modelcontextprotocol/sdk/types.js",
      "zod",
    ],
    test: [
      "@bounded-systems/seam-check",
      "@modelcontextprotocol/sdk/client/index.js",
      "@modelcontextprotocol/sdk/inMemory.js",
    ],
  });
});
