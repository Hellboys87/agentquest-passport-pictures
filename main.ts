// AgentQuest Passport Pictures entry.
//
// The picture is pre-rendered (see README) and shipped as entry.png.
// This program only copies it to the grader's output directory, so it
// needs no network, no fonts and no writes into the repository.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
