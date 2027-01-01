# Step 03 notes: Switching

Lab: lab/up.sh --servers, 23 devices · Docker memory: about 0.6 GB of 7.7 GB (one reading on 1 Jan 2027, not a measured peak)
Agent and model: Claude Code · Claude Opus 5.6
Route: On my own
Hours: in class 0 · at home 7 to 8 · total 7 to 8

Done when: not written before I started

## Decisions

Design-call question: Which switch should be the spanning-tree root, and which VLAN is native on the trunks?

| Date | Decision | Options I considered | Who decided | Why | What would change it |
| --- | --- | --- | --- | --- | --- |
| 1 Jan 2027 | (design call, part 1: the root switch) We shall make headquarters switch 1 as the root. I will give switch 1, the priority number 4096, and 2 times 4096 (8192) to HQ2, the backup root. | Leave both switches at the default priority, so the MAC address decides; or set the priority ourselves | Me | We should always make root with priority rather than MAC address. Switch 1 has the sign-in server and staff desktops and all 5 servers. So the path will be shorter and we have minimum latency. | If the sign-in server moves to be directly connected with switch 3, and many other devices go to switch 3 which are frequently accessed, then I will make switch 3 the root. |
| 1 Jan 2027 | (design call, part 2: the native VLAN on the trunk between hq-sw1 and hq-sw2) We create a dummy VLAN and make it a native VLAN. I would choose 4092. | VLAN 10 (staff); the admin VLAN (50); VLAN 1, the default; or a dummy VLAN | Me | If someone connects, his messages should not go to the sensitive equipment. The hacker also knows that VLAN 1 is the default one, and if we forgot to set the port, that is in VLAN 1. 4092 because it would be easy and separate and also have the option to make more native VLANs if we want to, like 4093 and 4094. | If many VLANs are added and someone decided to create VLANs with the last numbers, and to keep them separate, then our native VLAN choice would be a bad choice. |

## What I did and how to repeat it

- **VLANs:** We created VLANs for staff and separate for ATMs. We created separately for them. These are the virtual LAN in a switch. The second switch we connected with trunking.
- **Trunk:** The trunk is actually a single cable which can hold many VLANs and send many VLAN messages. Every switch adds a tag with the message, so that the other switch can get the tag and forward the message to the correct VLAN and the port.
- **Spanning tree:** Spanning tree is enabled to avoid a loop. If we add a second cable, then the packets will go in a loop. So we turned on the spanning tree first, before connecting the second cable.
- **Rogue switch:** Some intruder or attacker disconnects the staff PC and puts his own laptop and tries to become the root, then the BPDU guard blocks that.
- **Bundle:** We bundled two cables between two switches, so that the spare cable doesn't stay idle and both can share the traffic.
- **Zones:** We tested with VLANs. A guest can't reach an ATM or a server, because the ATM and the server are on different VLANs. So the guest's message, even a broadcast message, only goes to the VLAN where the guest is.

**How to repeat it** (my agent's list):

- Start the lab with `lab/up.sh --servers`. It sets up both switches from `lab/configs/hq-sw1/apply.sh` and `lab/configs/hq-sw2/apply.sh`.
- Then run `lab/configs/router-login.sh` and `lab/configs/hq-addresses.sh`, and wait 30 seconds for spanning tree.
- Test the zones with `tests/zones.sh`. Every command, with its Cisco IOS form, is in `ios/switching.txt`.
- The lab switch runs classic spanning tree (802.1D), not Rapid: a port waits 30 seconds before it forwards.

## AI-closed check

A script moved one access port, chosen at random, into the wrong VLAN. Neither I nor my agent was told which. I named the commands in their Cisco form, and my agent ran the Linux form of each one from `ios/switching.txt`.

**1 Jan 2027, how long it took: 156 seconds** (108 seconds to the repair).

| What I asked for | What was run | What I found |
| --- | --- | --- |
| VLAN brief | `bridge vlan show` on both switches | "Headquarters switch 2 has port 1 wrongly assigned. It should be assigned to VLAN 20, but currently assigned 50." |
| interface GigabitEthernet1/0/1, switchport access vlan 20 | on hq-sw2: `bridge vlan del dev eth1 vid 50`, then `bridge vlan add dev eth1 vid 20 pvid untagged` | |
| VLAN brief again | `bridge vlan show` on both switches | port 1 is in VLAN 20 |

## What was stopped

- My settings denied one of my agent's commands because it listed git tags (every `git tag` command is denied). My agent went on without it.
- The scope guard blocked nothing in this step.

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

- What I learned: I learned the concept of VLAN, and trunking, adding a spare cable, spanning tree, LACP, BPDUs, and BPDU guard and port guard. I also learned about trunking, how to connect two switches through a trunk, where multiple VLANs can go.
- What was hard, and how I got past it: The hard part was the loop. I got past it by learning about it with Claude.
- What I will learn next on my own: There are several commands which I couldn't memorize, so I will learn those commands.
