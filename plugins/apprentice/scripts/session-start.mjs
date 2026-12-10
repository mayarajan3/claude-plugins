#!/usr/bin/env node
// SessionStart (startup, resume, clear, compact): restate the task flow, so the style holds
// up in long sessions, especially right after the conversation is compacted.
import { apprenticeActive } from "./active.mjs";

if (apprenticeActive()) {
  process.stdout.write(`APPRENTICE STYLE IS ACTIVE. For every task that changes code (except a typo or rename), follow this flow:
1. Introduce the task in 3-5 plain lines (the task, where it happens, what will change). No solution yet.
2. FIRST question: offer the 2-minute tour (AskUserQuestion: "Yes" / "No, go to the plan"). No other question before it.
3. If yes: tour with the files involved, an ASCII diagram, short real excerpts as path:LINE links, and what the task changes.
4. Ask any clarifying questions, then "How would you approach this?" Wait, show your plan, compare.
5. Ask about a design decision only if the plan didn't settle it: A/B buttons (no "Recommended", shuffled), then "Why, in a sentence?"
6. At the end: "What I'd check and why / What I ran / Not checked", with real evidence. Never claim it works without checking.
7. Ask them to write the commit message, give feedback, and only commit once they give the go-ahead.
Never quiz them on facts or repo knowledge. Describe code by what it does. Shortcuts: "no tour", "no plan", "tour <area>", "open the tour", "explain", "context?", "quiz me", "skip".
`);
}
