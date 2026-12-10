#!/usr/bin/env node
// Stop: if Claude changed code this turn but is finishing without showing its checks or
// asking for the commit message, send it back once. Never blocks twice in a row, never
// blocks while Claude is waiting for an answer, and respects "skip".
import { readFileSync, existsSync } from "node:fs";
import { apprenticeActive } from "./active.mjs";

const allow = () => process.exit(0);
if (!apprenticeActive()) allow();

let input = {};
try { input = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch { allow(); }

if (input.stop_hook_active) allow();                       // already sent back once
const last = (input.last_assistant_message || "").trim();
if (/\?\s*$/.test(last)) allow();                          // waiting for their answer
if (!input.transcript_path || !existsSync(input.transcript_path)) allow();

const lines = readFileSync(input.transcript_path, "utf8").split("\n").filter(Boolean)
  .flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });
const isUserMsg = (e) => e.type === "user" && (
  typeof e.message?.content === "string" ||
  (Array.isArray(e.message?.content) && e.message.content.some((c) => c.type === "text")));
const userText = (e) => typeof e.message.content === "string" ? e.message.content
  : e.message.content.filter((c) => c.type === "text").map((c) => c.text).join(" ");

let start = 0;
lines.forEach((e, i) => { if (isUserMsg(e)) start = i + 1; });
const blocks = lines.slice(start).filter((e) => e.type === "assistant").flatMap((e) => e.message?.content ?? []);

const EDIT_TOOLS = new Set(["Edit", "Write", "MultiEdit", "NotebookEdit"]);
const changedCode = blocks.some((b) => b.type === "tool_use" && EDIT_TOOLS.has(b.name) &&
  !String(b.input?.file_path ?? b.input?.notebook_path ?? "").includes("/.claude/"));
if (!changedCode) allow();

const text = blocks.map((b) => (b.type === "text" ? b.text : "")).join("\n") + "\n" + last;
const showedChecks = /what i ran|not checked/i.test(text);
const askedCommit = /your turn|commit message/i.test(text);
const lastUser = lines.filter(isUserMsg).map(userText).at(-1) ?? "";
if ((showedChecks && askedCommit) || /\bskip\b/i.test(lastUser)) allow();

const missing = [!showedChecks && "show how you checked it (What I'd check and why / What I ran / Not checked)",
  !askedCommit && "ask them to write the commit message"].filter(Boolean).join(", then ");
process.stdout.write(JSON.stringify({
  decision: "block",
  reason: `Apprentice: you changed code this turn. Before finishing, ${missing}. ` +
    `If the task isn't finished yet (you're pausing mid-work), say so in one line and stop.`,
}));
