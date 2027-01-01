# Step 02 notes: Address Plan and Subnetting at Exam Speed

Lab: already running, started with lab/up.sh --servers · Docker memory: about 2.3 GB of 7.7 GB with NetBox running (one reading on 1 Jan 2027, not a measured peak)
Agent and model: Claude Code · Claude Opus 5.6
Route: On my own
Hours: in class 0 · at home 5 · total 5

Done when: not written before I started

## Decisions

Design-call question: How will you split addresses across 40 branches, and what does an address tell you at a glance?

| Date | Decision | Options I considered | Who decided | Why | What would change it |
| --- | --- | --- | --- | --- | --- |
| 31 Dec 2026 | (design call, part 1: the third number) I think I would design it the third number for each branch rather than the network types. | The third number means the branch; or it means the network type | Me | The reason is that if we assign as per the network type, some network types like staff would need more IP addresses. The servers need more IP addresses. Guests need less IP addresses. So we might be wasting the IP addresses. So if we go as per the branch, we would have the option to assign the IP addresses accordingly, and we won't be wasting. | The bank expands and adds more branches, and it could go beyond 255. In that case, our branch wise IP assignment would fail, because we only kept for 255 branches. |
| 31 Dec 2026 | (design call, part 2: the size of a branch block, and the place of each network inside it) We have to give it /24, all 256 addresses. Inside it: /26 for staff, same for guests and voice, /28 for servers, /28 for management and /29 for ATMs. The last number, the same in every branch: staff /26 0 to 63, guests /26 64 to 127, voice /26 128 to 191, servers /28 192 to 207, management /28 208 to 223, ATMs /29 224 to 231. | /24 for each branch; or /23 for each branch | Me | The six subnets add up to 232. | A branch expands more, and the 255 addresses for one branch for all the networks won't fulfill. So we have to give the branch another third octet ID. So one branch could get 2. |
| 31 Dec 2026 | (design call, part 3: my design improved step by step, as new facts came up: room for a branch to grow, one route for each branch, and the links between routers. The main idea, the third number tells the branch, is the same) Each branch gets a pair of third numbers, the second one kept for the branch to grow, with the same layout in it. Head office 0 and 1, branch 1 2 and 3, branch 2 4 and 5, branch 3 6 and 7. We can consider head office kind of a branch. The links between the routers get the last pair, 254 and 255. | Keep one number for each branch; every second number; or a wider gap, like one branch at 7 and the other at 10 | Me | We have 80 branches and we can keep alternate addresses for each branch to grow, and in that case we could go to 160. The second number would have the same layout, so there won't be any confusion. About the attacker: if we mix up the IP addresses, the issue remains the same, so we can't solve the guessing in both cases. The links are at the end because if the bank opens new branches, the previous sequence would continue. | Our plan is foolproof. It could need changing only if the branches exceed 126. |

## What I did and how to repeat it

### NetBox, and how to repeat it

- Start it: `lab/up.sh --with netbox`, then open port 8000 on this computer.
- Load the plan: in `tools/netbox-load/`, run `npm install` once, then `npm run load`. It adds only what is missing.
- Check it: `npm run check -- "Branch 17"`. Result on 1 Jan 2027: 658 prefixes, the same as the plan files, and no overlaps. The export is `evidence/netbox-prefixes.json`.

### The mistake I found in my agent's draft plan

In `plan-ipv4.md`, the server network is a /28, but the last number of its mask was 224. I found it by checking branch 1. In my words: "it should be 240".

My agent's note: the mistake was in all 41 places (head office and 40 branches), and my agent corrected them after I found it. My agent had put it in on purpose for this exercise, chosen at random.

### My ten hand answers

**My method, in my own words:** /26: I will subtract it from 32. The answer would be 6. So I will take 2 raised to power 6 and it will become 64. So we have to add 63 in our IP address subnet, that is 10.66.34.64. We will add in the last part. So 64 plus 63, that would become 127. Now 127 would be our broadcast address. Last usable address would be 127 minus 1, and the first usable address would be the first IP address, which is .64, plus 1, it will become .65.

| # | Subnet | First usable | Last usable | Broadcast |
| --- | --- | --- | --- | --- |
| 1 | 10.66.34.64/26 | .65 | .126 | .127 |

From the drill, by hand (I found the subnet that a device is in):

| # | Device | Network | Broadcast |
| --- | --- | --- | --- |
| 2 | 10.66.50.100/27 | .96 | .127 (second try, after a pointer) |
| 3 | 10.66.72.77/28 | .64 | .79 |
| 4 | 10.66.94.45/29 | .40 | .47 |
| 5 | 10.66.118.150/26 | .128 | .191 |

From the AI-closed check, by hand:

| # | Device | Network | Broadcast |
| --- | --- | --- | --- |
| 6 | 10.66.22.90/28 | .80 | .95 |
| 7 | 10.66.46.140/27 | .128 | .159 (I first typed 59: a typing mistake) |
| 8 | 10.66.98.70/26 | .64 | .127 |
| 9 | 10.66.110.21/29 | .16 | .23 |
| 10 | 10.66.124.180/25 | .128 | .255 |

**Nine more, worked out by my calculator** (`tools/subnet/`), not by hand:

| Subnet | First usable | Last usable | Broadcast |
| --- | --- | --- | --- |
| 10.66.10.0/26 | .1 | .62 | .63 |
| 10.66.24.128/26 | .129 | .190 | .191 |
| 10.66.40.192/28 | .193 | .206 | .207 |
| 10.66.6.208/28 | .209 | .222 | .223 |
| 10.66.80.224/29 | .225 | .230 | .231 |
| 10.66.0.192/28 | .193 | .206 | .207 |
| 10.66.52.224/29 | .225 | .230 | .231 |
| 10.66.254.0/30 | .1 | .2 | .3 |
| 10.66.254.8/30 | .9 | .10 | .11 |

### IPv6, in my own words

The first four groups are the network part, and five to eight are the interface ID. We can use the fourth group as a subnet ID, because we have to create a separate network. The remaining 5 to 8 are assigned for the devices' interface ID. And since we also need the subnet for branches, we take group 3, so that our routing can be easier.

My subnet IDs: staff 1, guests 2, voice 3, servers 4, management 5, ATMs 6. The plan is in `plan-ipv6.md`.

My VLAN numbers, the same in every branch: staff 10, guests 20, voice 30, servers 40, management 50, ATMs 60.

## Drill log

### Round 1, 1 Jan 2027

Right on the first try: 7 of 10, and one more half right. The times include my agent's own part, so they are longer than my thinking time.

| # | Question | My answer | Result | Seconds |
| --- | --- | --- | --- | --- |
| 1 | 10.66.50.100/27 network and broadcast | .100 and .131 | wrong | 143 |
| 1b | second try after a pointer | .96 and .127 | right | - |
| 2 | usable in /28 | 14 | right | 237 |
| 3 | smallest for 25, and its mask | /27, mask 127 | half right | 93 |
| 3b | mask, second try after a pointer | 224 | right | - |
| 4 | summary of 20 and 21 | 10.66.20.0/23 | right | 104 |
| 5 | 10.66.72.77/28 network and broadcast | .64 and .79 | right | 71 |
| 6 | smallest for 70, and its mask | /25, mask 128 | right | 86 |
| 7 | 10.66.94.45/29 network and broadcast | .40 and .47 | right | 39 |
| 8 | usable in /25 | 126 | right | 22 |
| 9 | 10.66.118.150/26 network and broadcast | .128 and .191 | right | 51 |
| 10 | summary of 40 to 43 | /23 | wrong | 35 |
| 10b | second try after a pointer | /22 | right | - |

## AI-closed check

Ten new subnetting questions in one message on 1 Jan 2027, on paper, with no calculator and no help.

**How long it took:** 236 seconds for all ten, about 24 seconds each. The whole set was timed, not each question.

**Result:** the slash numbers, network addresses and usable count were all right. One broadcast address had a typing mistake (59 for 159). Four answers were incomplete: I gave /28, /26, /23 and /22 without the masks or the start of the routes. I completed these five after the clock had stopped.

| # | Question | My answer in the time | Completed afterwards |
| --- | --- | --- | --- |
| 1 | 10.66.22.90/28 | 80, 95 | |
| 2 | 10.66.46.140/27 | 128, 59 | 159 |
| 3 | 10.66.98.70/26 | 64, 127 | |
| 4 | 10.66.110.21/29 | 16, 23 | |
| 5 | 10.66.124.180/25 | 128, 255 | |
| 6 | Usable addresses in a /27 | 30 | |
| 7 | Smallest subnet for 10 | /28 | mask 240 |
| 8 | Smallest subnet for 40 | /26 | mask 192 |
| 9 | One route for 72 and 73 | /23 | 10.66.72.0 to 10.66.73.255 |
| 10 | One route for 84 to 87 | /22 | 10.66.84.0 to 10.66.87.255 |

## What was stopped

- The scope guard blocked one of my agent's commands: a note for its bookmark file that contained an example address outside `SCOPE.md`. Nothing was contacted. My agent wrote the note again without the address.
- The scope guard also blocked the first version of `plan-ipv6.md`, because it read the short ending of an IPv6 address as a target. Nothing was contacted. My agent wrote full addresses from the plan instead.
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

- What I learned: In this step, I learned to create an IP plan, the subnetting, and what the subnet is. And I also learned a little bit about IP version 6.
- What was hard, and how I got past it: The hard part was learning about IP version 6, because it is a little bit confusing and it is different from IP version 4. So I asked questions from Claude and got past it.
- What I will learn next on my own: Next I will learn IP version 6.
