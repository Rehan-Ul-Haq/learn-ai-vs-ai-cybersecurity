# Step 02 notes: Address Plan and Subnetting at Exam Speed

Lab: already running, started with lab/up.sh --servers · Docker memory at peak: ___ GB
Agent and model: Claude Code · Claude Opus 5.6
Route: On my own
Hours: in class 0 · at home ___ · total ___

Done when:

## Decisions

Design-call question: How will you split addresses across 40 branches, and what does an address tell you at a glance?

| Date | Decision | Options I considered | Who decided | Why | What would change it |
| --- | --- | --- | --- | --- | --- |
| 31 Dec 2026 | (design call, part 1: the third number) I think I would design it the third number for each branch rather than the network types. | The third number means the branch; or it means the network type | Me | The reason is that if we assign as per the network type, some network types like staff would need more IP addresses. The servers need more IP addresses. Guests need less IP addresses. So we might be wasting the IP addresses. So if we go as per the branch, we would have the option to assign the IP addresses accordingly, and we won't be wasting. | The bank expands and adds more branches, and it could go beyond 255. In that case, our branch wise IP assignment would fail, because we only kept for 255 branches. |
| 31 Dec 2026 | (design call, part 2: the size of a branch block, and the place of each network inside it) We have to give it /24, all 256 addresses. Inside it: /26 for staff, same for guests and voice, /28 for servers, /28 for management and /29 for ATMs. The last number, the same in every branch: staff /26 0 to 63, guests /26 64 to 127, voice /26 128 to 191, servers /28 192 to 207, management /28 208 to 223, ATMs /29 224 to 231. | /24 for each branch; or /23 for each branch | Me | The six subnets add up to 232. | A branch expands more, and the 255 addresses for one branch for all the networks won't fulfill. So we have to give the branch another third octet ID. So one branch could get 2. |
| 31 Dec 2026 | (design call, part 3: my design improved step by step, as new facts came up: room for a branch to grow, one route for each branch, and the links between routers. The main idea, the third number tells the branch, is the same) Each branch gets a pair of third numbers, the second one kept for the branch to grow, with the same layout in it. Head office 0 and 1, branch 1 2 and 3, branch 2 4 and 5, branch 3 6 and 7. We can consider head office kind of a branch. The links between the routers get the last pair, 254 and 255. | Keep one number for each branch; every second number; or a wider gap, like one branch at 7 and the other at 10 | Me | We have 80 branches and we can keep alternate addresses for each branch to grow, and in that case we could go to 160. The second number would have the same layout, so there won't be any confusion. About the attacker: if we mix up the IP addresses, the issue remains the same, so we can't solve the guessing in both cases. The links are at the end because if the bank opens new branches, the previous sequence would continue. | Our plan is foolproof. It could need changing only if the branches exceed 126. |

## What I did and how to repeat it

### The mistake I found in my agent's draft plan

### My ten hand answers

## Drill log

## AI-closed check

## What was stopped

- The scope guard blocked one of my agent's commands: a note for its bookmark file that contained an example address outside `SCOPE.md`. Nothing was contacted. My agent wrote the note again without the address.
- My settings denied one of my agent's commands because it listed git tags (every `git tag` command is denied). My agent went on without it.

## Practice

Practice:
Missed:

## Submission checklist

- [ ] **Plan:** IPv4 and IPv6 for HQ and 40 branches, every subnet sized with a reason.
- [ ] **Your agent's mistake:** at least one found and fixed, recorded in `NOTES.md`.
- [ ] **NetBox:** the plan loaded and exported.
- [ ] **Calculator:** tests pass against your hand answers.
- [ ] **Speed:** ten in a row under 30 seconds each, AI closed, logged.
- [ ] **Rails:** nothing in this step aimed outside `SCOPE.md`, no real data, and no block ignored or worked around. `NOTES.md` lists what was stopped: the scope guard's blocks (Claude Code), and the commands you refused or your settings denied (OpenCode), or "none".
- [ ] **Decisions:** this step's design call in the Decisions table, marked **Me**, committed before the work that builds it.
- [ ] **Reflection:** three lines in `NOTES.md`: what I learned, what was hard and how I got past it, and what I will learn next on my own.
- [ ] Tagged `step-02-done` and pushed to your fork.

## Reflection

- What I learned:
- What was hard, and how I got past it:
- What I will learn next on my own:
