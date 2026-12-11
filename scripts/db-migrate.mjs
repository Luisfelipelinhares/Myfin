#!/usr/bin/env node
/**
 * Executa as migrations de supabase/migrations em qualquer ambiente.
 *
 * Uso:
 *   npm run db:push                          -> projeto vinculado (supabase link)
 *   npm run db:push -- --env local           -> stack local (Docker / supabase start)
 *   npm run db:push -- --env production      -> usa SUPABASE_DB_URL do arquivo .env.production
 *   npm run db:push -- --env staging         -> usa SUPABASE_DB_URL do arquivo .env.staging
 *   npm run db:push -- --db-url "postgresql://..."   -> qualquer banco PostgreSQL
 *
 *   npm run db:status [-- --env <nome>]      -> lista migrations aplicadas/pendentes
 *   npm run db:push:dry [-- --env <nome>]    -> mostra o que seria aplicado, sem aplicar
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const COMMANDS = {
  push: ["db", "push"],
  status: ["migration", "list"],
};

function parseArgs(argv) {
  const [command = "push", ...rest] = argv;
  const options = { command, env: "linked", dbUrl: "", passthrough: [] };

  for (let i = 0; i < rest.length; i++) {
    const arg = rest[i];

    if (arg === "--env") options.env = rest[++i];
    else if (arg.startsWith("--env=")) options.env = arg.slice(6);
    else if (arg === "--db-url") options.dbUrl = rest[++i];
    else if (arg.startsWith("--db-url=")) options.dbUrl = arg.slice(9);
    else options.passthrough.push(arg);
  }

  return options;
}

// Leitor simples de arquivos .env (KEY=VALUE), compatível com Node 18
function readEnvFile(filePath) {
  if (!existsSync(filePath)) return {};

  const values = {};
  for (const line of readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    values[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
  return values;
}

function maskUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.password) parsed.password = "****";
    return parsed.toString();
  } catch {
    return "(URL inválida)";
  }
}

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function resolveTarget({ env, dbUrl }) {
  if (dbUrl) {
    return { label: maskUrl(dbUrl), flags: ["--db-url", dbUrl] };
  }

  if (env === "linked") {
    return { label: "projeto vinculado (supabase link)", flags: ["--linked"] };
  }

  if (env === "local") {
    return { label: "stack local (Docker)", flags: ["--local"] };
  }

  // Qualquer outro nome: procura SUPABASE_DB_URL em .env.<nome> ou nas variáveis do sistema
  const envFile = path.resolve(process.cwd(), `.env.${env}`);
  const fileValues = readEnvFile(envFile);
  const url = fileValues.SUPABASE_DB_URL || process.env.SUPABASE_DB_URL;

  if (!url) {
    fail(
      `SUPABASE_DB_URL não encontrada para o ambiente "${env}".\n` +
        `  Crie o arquivo .env.${env} com:\n` +
        `  SUPABASE_DB_URL=postgresql://postgres.<ref>:<senha>@<host>:5432/postgres`
    );
  }

  if (!/^postgres(ql)?:\/\//.test(url)) {
    fail(
      `SUPABASE_DB_URL do ambiente "${env}" deve começar com postgresql://\n` +
        `  (use a connection string do banco, não a URL https do projeto).`
    );
  }

  return { label: `${env} → ${maskUrl(url)}`, flags: ["--db-url", url] };
}

const options = parseArgs(process.argv.slice(2));
const baseArgs = COMMANDS[options.command];

if (!baseArgs) {
  fail(`Comando desconhecido "${options.command}". Use: push ou status.`);
}

const target = resolveTarget(options);
const args = [...baseArgs, ...target.flags, ...options.passthrough];

console.log(`\n▶ supabase ${baseArgs.join(" ")}`);
console.log(`  Ambiente: ${target.label}\n`);

const result = spawnSync("npx", ["supabase", ...args], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

process.exit(result.status ?? 1);
