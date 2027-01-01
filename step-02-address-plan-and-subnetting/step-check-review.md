# Check of step-02-address-plan-and-subnetting before commit

Checked on 1 Jan 2027 with the work-checker skill. Pass and fail come from the code's report, `step-check.md` (no AI in it, saved unedited). The leads in part 2 are the agent's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code, on the learner's fork, with `--run`.

## 1. What the code found

5 exceptions. For each one, in the code's own words, then the likely cause:

- [ ] **"step-02-address-plan-and-subnetting/NOTES.md: the Reflection needs three filled lines (learned; hard and how you got past it; next on your own)."** True: the three lines are still empty. Only the learner can write them.
- [ ] **"step-02-address-plan-and-subnetting: work was committed before this step's NOTES.md (commit the design call first)."** Likely a false alarm, as in step 01: the check also looks at the `lab` folder, whose first commit is the bootcamp's own. In this step, the design call was committed in "390af67" and "b224275", both on 31 Dec, and the plan built from it came after them, in "59d7643".
- [ ] **"lab/clab-valmora/.tls/ca/ca.key, line 1: looks like a private key block (value not shown)"** Likely a false alarm: containerlab makes this file for the lab, and git ignores the folder (`.gitignore`: "lab/clab-*/").
- [ ] **"lab/soc/soc-up.sh, line 35: looks like a Wazuh or lab password (value not shown)"** and **line 36**. Likely a false alarm: this is the bootcamp's own file, and this step didn't change it.

## 2. The agent's review: leads to check yourself

- [ ] **Plan.** Evidence found: "## Why each subnet has its size" (`plan-ipv4.md`) and "## Why these sizes" (`plan-ipv6.md`), for head office and 40 branches.
- [ ] **Your agent's mistake.** Evidence found: "the last number of its mask was 224" and "it should be 240" (`NOTES.md`). The notes also say that the agent had put the mistake in on purpose.
- [ ] **NetBox.** Evidence found: "658 prefixes, the same as the plan files, and no overlaps" (`NOTES.md`), and the export `evidence/netbox-prefixes.json`.
- [ ] **Calculator.** Evidence found: ten hand answers in `tools/subnet/test/hand-answers.ts`. The agent ran the tests separately, because the checker doesn't run this folder: 23 of 23 passed, and 3 of 3 in `tools/netbox-load/`.
- [ ] **Speed.** Evidence found in part: "236 seconds for all ten, about 24 seconds each" (`NOTES.md`). But also: "Four answers were incomplete" and "One broadcast address had a typing mistake". A strict reader may say that this isn't yet ten right in a row.
- [ ] **Rails.** Evidence found: "The scope guard blocked one of my agent's commands", and two more stops, under "What was stopped" (`NOTES.md`). After each block the agent took the out-of-scope text out; no target was hidden.
- [ ] **Decisions.** Evidence found: three rows marked "Me" (`NOTES.md`).
- [ ] **Reflection.** Evidence missing: the three lines are empty.
- [ ] **Tag and push.** Not done yet.

Other leads:

- [ ] **Empty places in `NOTES.md`:** "Done when", the hours, and the Docker memory at peak.
- [ ] **"Our plan is foolproof"** (`NOTES.md`, Decisions). The row before it names another limit: "A branch expands more". Check that you still want this word.

## 3. Not checked

Whether the push reached GitHub.

## 4. Your decisions

- [ ] Whether the flagged "secrets" are false alarms, as the agent thinks.
- [ ] Whether the speed check is good enough as it stands.

## 5. After the review (1 Jan 2027)

- The learner dictated the three reflection lines, and "Done when" and the memory line are filled in. The code check was run again: see `step-check.md`.
