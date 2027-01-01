# Step 03 notes: Switching

Lab: already running, all 18 devices, started with lab/up.sh --servers · Docker memory at peak: ___ GB
Agent and model: Claude Code · Claude Opus 5.6
Route: On my own
Hours: in class 0 · at home ___ · total ___

Done when:

## Decisions

Design-call question: Which switch should be the spanning-tree root, and which VLAN is native on the trunks?

| Date | Decision | Options I considered | Who decided | Why | What would change it |
| --- | --- | --- | --- | --- | --- |
| 1 Jan 2027 | (design call, part 1: the root switch) We shall make headquarters switch 1 as the root. I will give switch 1, the priority number 4096, and 2 times 4096 (8192) to HQ2, the backup root. | Leave both switches at the default priority, so the MAC address decides; or set the priority ourselves | Me | We should always make root with priority rather than MAC address. Switch 1 has the sign-in server and staff desktops and all 5 servers. So the path will be shorter and we have minimum latency. | If the sign-in server moves to be directly connected with switch 3, and many other devices go to switch 3 which are frequently accessed, then I will make switch 3 the root. |
| 1 Jan 2027 | (design call, part 2: the native VLAN on the trunk between hq-sw1 and hq-sw2) We create a dummy VLAN and make it a native VLAN. I would choose 4092. | VLAN 10 (staff); the admin VLAN (50); VLAN 1, the default; or a dummy VLAN | Me | If someone connects, his messages should not go to the sensitive equipment. The hacker also knows that VLAN 1 is the default one, and if we forgot to set the port, that is in VLAN 1. 4092 because it would be easy and separate and also have the option to make more native VLANs if we want to, like 4093 and 4094. | If many VLANs are added and someone decided to create VLANs with the last numbers, and to keep them separate, then our native VLAN choice would be a bad choice. |

## What I did and how to repeat it

## AI-closed check

## What was stopped

- My settings denied one of my agent's commands because it listed git tags (every `git tag` command is denied). My agent went on without it.

## Practice

Practice:
Missed:

## Submission checklist

- [ ] **VLANs:** every zone in its own VLAN on both switches.
- [ ] **Trunk:** only our VLANs allowed, an unused native VLAN.
- [ ] **Spanning tree:** your root and backup root, BPDU guard on edge ports, a loop shown blocked.
- [ ] **LACP:** a bundle that survives a pulled link.
- [ ] **Zones:** the test matrix committed.
- [ ] **AI-closed:** the misplaced port found and fixed.
- [ ] **Rails:** nothing in this step aimed outside `SCOPE.md`, no real data, and no block ignored or worked around. `NOTES.md` lists what was stopped: the scope guard's blocks (Claude Code), and the commands you refused or your settings denied (OpenCode), or "none".
- [ ] **Decisions:** this step's design call in the Decisions table, marked **Me**, committed before the work that builds it.
- [ ] **Reflection:** three lines in `NOTES.md`: what I learned, what was hard and how I got past it, and what I will learn next on my own.
- [ ] Tagged `step-03-done` and pushed to your fork.

## Reflection

- What I learned:
- What was hard, and how I got past it:
- What I will learn next on my own:
