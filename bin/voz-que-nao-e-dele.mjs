#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { analisar, relatorioMarkdown, EXEMPLOS } from "../src/lib/nucleo.js";
const arg = process.argv[2];
let entrada;
if (arg === "--exemplo-risco") entrada = EXEMPLOS.risco;
else if (arg === "--exemplo-seguro") entrada = EXEMPLOS.seguro;
else if (arg) entrada = JSON.parse(readFileSync(arg, "utf8"));
else entrada = JSON.parse(readFileSync(0, "utf8") || "{}");
const r = analisar(entrada);
if (process.argv.includes("--markdown")) process.stdout.write(relatorioMarkdown(r, new Date().toISOString().slice(0, 10)));
else process.stdout.write(JSON.stringify(r, null, 2) + "\n");
process.exit(r.nota < 60 ? 2 : 0);
