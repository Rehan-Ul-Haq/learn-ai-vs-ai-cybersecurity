# Step 01 notes: How Networks Work, and Cisco IOS

Lab: lab/up.sh --servers · Docker memory at peak: ___ GB (about 0.7 of 7.7 GB just after the start)
Agent and model: Claude Code · Claude Opus 5.6
Route: On my own
Hours: in class 0 · at home ___ · total ___

Done when: <one sentence, in my own words, before I start>

## Decisions

Design-call question: What should every Valmora router's login banner say, and what must it never reveal?

| Date | Decision | Options I considered | Who decided | Why | What would change it |
| --- | --- | --- | --- | --- | --- |
| 31 Dec 2026 | (design call) I think the manager would say Only authorized people can access, and any unauthorized attempt would lead to the legal consequences. And it should not reveal any way how the login would work, because only authorized people would know the authentication way or login technique. | Option 1: the banner names the bank. Option 2: the banner gives the warning without saying whose system it is. I choose option 2. | Me | Because option 1 is not correct. It states the server belongs to the Valmora Bank. Anyone mistakenly or accidentally reaching that server would know that the server belongs to Valmora Bank. He can think of some bad intentions. So the option 2, because it is only the warning which someone need. The authorized access would already know that this server belongs to Valmora Bank, so it doesn't need to explicitly say. | The only way or only reason to put the bank's name in the banner is if that server isn't connected in any way to the external network, and it is only limited to the LAN and there is no way some intruder can access it. |

## What I did and how to repeat it

### The three captured conversations

### What my agent got wrong, or left vague

### IPv6 next to IPv4

### Router setup, and proof that it works

## AI-closed check

(What I ran, what I found, how long it took. No AI help.)

## What was stopped

## Practice

Practice:
Missed:

## Submission checklist

- [ ] **Captures:** three conversations captured and explained, with at least one correction of your own.
- [ ] **IPv6:** one IPv6 packet explained next to an IPv4 one.
- [ ] **Routers:** hostname, banner, local users, SSH only, saved, on all four.
- [ ] **IOS:** `ios/basic-setup.txt` complete.
- [ ] **AI-closed:** branch 3 set up from blank with your commands, recorded in `NOTES.md`.
- [ ] **Rails:** nothing in this step aimed outside `SCOPE.md`, no real data, and no block ignored or worked around. `NOTES.md` lists what was stopped: the scope guard's blocks (Claude Code), and the commands you refused or your settings denied (OpenCode), or "none".
- [ ] **Decisions:** this step's design call in the Decisions table, marked **Me**, committed before the work that builds it.
- [ ] **Reflection:** three lines in `NOTES.md`: what I learned, what was hard and how I got past it, and what I will learn next on my own.
- [ ] Tagged `step-01-done` and pushed to your fork.

## Reflection

- What I learned:
- What was hard, and how I got past it:
- What I will learn next on my own:
