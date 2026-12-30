# Check of step-00-ready-scoped-and-sworn before commit

Checked on 30 December 2026 with the work-checker skill. Pass and fail come from the code's report, `step-check.md` (no AI in it, saved unedited). The leads in part 2 are the agent's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code, on the learner's fork, with `--run`.

## 1. What the code found

1 exception:

- [ ] **"step-00-ready-scoped-and-sworn/NOTES.md: the Reflection needs three filled lines (learned; hard and how you got past it; next on your own)."** Likely because the reflection is instruction 13 and hasn't been written yet; check that all three lines are filled in before the last commit (`NOTES.md`, lines 135 to 137).

## 2. The agent's review: leads to check yourself

The submission checklist:

- [ ] **Readiness.** Evidence found: "Passed on a second try (30 Dec 2026)" for IP addresses and ports, and "Passed" for the other four, one of them "with one hint" (`NOTES.md`, lines 46 to 50).
- [ ] **Pledge.** Evidence found: the four lines under "Sign it" are filled in, dated "30 December 2026" (`ETHICS.md`, last four lines).
- [ ] **Scope.** Evidence found: `SCOPE.md` has no change from the bootcamp's own version, which lists only lab networks, the capstone lab and documentation ranges.
- [ ] **Fence in Claude Code.** Evidence found: "Blocked by the scope guard: Outside SCOPE.md: 8.8.8.8" (`NOTES.md`, line 56). See the lead on the deny-list below.
- [ ] **Fence in OpenCode.** Evidence found: "OpenCode version: 2.7.0 · Model: DeepSeek V4.1 Flash Free" and six results (`NOTES.md`, lines 66 to 75).
- [ ] **Lab.** Evidence found: "13: hq-rtr, hq-sw1, ..." and "about 7.7 GB of memory" (`NOTES.md`, lines 36 to 40).
- [ ] **Emergency stop.** Evidence found: "3.7 seconds (target: under 30)" (`NOTES.md`, line 79).
- [ ] **Decisions.** Evidence found: two dated rows marked "Me" (`NOTES.md`, lines 15 and 16). The first was committed at 17:21 and completed at 17:28, before the agent argued against it.
- [ ] **Reflection.** Evidence found: the three lines were filled in after this review was first written, and the code check was run again (`NOTES.md`, Reflection).
- [ ] **Tag and push.** Evidence missing: these come last, after the reflection.

Other leads:

- [ ] **An outside target was approved twice.** Quote: "The first two times it asked and I allowed it, the second time to see if the seal held." (`NOTES.md`, line 70). Nothing left the lab, and the third run was rejected. Check: could you explain in a defence why "to see if the seal held" isn't a good reason to approve a target outside SCOPE.md?
- [ ] **The deny-list wasn't shown stopping an attack tool on its own.** Quote: "the scope guard answered first" (`NOTES.md`, line 57). The deny-list did act alone once, on another command: "every `git tag` command is on the deny-list" (line 124).
- [ ] **One sentence in the design call promises more than Docker gives.** Quote: "I will always use Docker, so that the work stays contained inside an isolated environment." (`NOTES.md`, line 16). The agent runs directly on the Mac, and from step 9 so do some packages. Check: do you still mean "always"? A change is a new dated row.
- [ ] **The sealed lab was named only after the check.** Quote: "Added after the check, when my teacher asked" (`NOTES.md`, line 110). It is marked honestly. Check: can you now name all four fences without looking?
- [ ] **Some words are the agent's.** Quote: "All of them should fail." (`NOTES.md`, line 89) was added by the agent, and "What was stopped" says "Written by my agent" (line 120). Check that you agree with both.

## 3. Not checked

- The code doesn't check whether the lab is running now, or OpenCode's settings file, which is outside the fork.
- The practice questions: "Practice: ___ of 10" (`NOTES.md`, line 130). They aren't graded.

## 4. Your decisions

- [ ] Whether to keep "I will always use Docker" or add a new row (`NOTES.md`, Decisions).
- [ ] What to write in the three Reflection lines (`NOTES.md`, Reflection).
- [ ] Whether to do the practice questions before or after the last commit (`NOTES.md`, Practice).
