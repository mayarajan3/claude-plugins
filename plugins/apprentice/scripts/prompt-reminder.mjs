#!/usr/bin/env node
// UserPromptSubmit: a one-line reminder next to each message.
import { apprenticeActive } from "./active.mjs";

if (apprenticeActive()) {
  process.stdout.write(
    "[apprentice] If this is a new code-changing task: introduce it, offer the tour as the FIRST question, " +
    "ask for their plan, and end with checks + their commit message. Never quiz on facts or repo knowledge.\n"
  );
}
