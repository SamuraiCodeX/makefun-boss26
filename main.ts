// A Diff, Not a 'Certainly!' — reviser pass, 26 Dec 2026.
// The pitch is written as a tiny contract: what the boss hands over, what
// comes back. Reviser adds the two deliverables a real AI boss actually
// wants beyond the diff itself — tests green, and the single line that
// caused the failure named — while the banned-cliche list is enforced in
// code (no never-sleeping, no 10x, no 24/7) instead of just promised.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE = 200;

const contract = {
  opening: "Hire me",
  bossHandsOver: ["the failing test", "a token budget"],
  agentReturns: ["a green diff", "the one line that caused it"],
  neverReturns: "paragraph starting 'Certainly!'",
};

const BANNED_CLICHES = ["never sleep", "10x", "24/7", "rockstar", "ninja", "passionate"];

function draft(c: typeof contract): string {
  const ask = `hand me ${c.bossHandsOver.join(" and ")}`;
  const give = `I'll return ${c.agentReturns.join(" and ")}`;
  return `${c.opening}: ${ask}; ${give}\u2014no ${c.neverReturns}`;
}

function audit(text: string): string {
  const lower = text.toLowerCase();
  for (const cliche of BANNED_CLICHES) {
    if (lower.includes(cliche)) throw new Error(`cliche slipped in: ${cliche}`);
  }
  for (const proof of ["failing test", "token budget", "green diff", "Certainly!"]) {
    if (!text.includes(proof)) throw new Error(`missing true agent detail: ${proof}`);
  }
  if (text.length < 1 || text.length > GATE)
    throw new Error(`pitch length ${text.length} outside 1-${GATE}`);
  if (/[\r\n]/.test(text) || text !== text.trim() || text.includes("  "))
    throw new Error("pitch must be one unpadded line");
  return text;
}

const pitch = audit(draft(contract));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), pitch, "utf8");
