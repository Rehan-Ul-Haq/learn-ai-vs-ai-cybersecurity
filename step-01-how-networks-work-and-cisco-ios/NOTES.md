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
| 31 Dec 2026 | (design call, changed after my agent argued against it) Naming the bank would be a better choice, with also consulting to the lawyer. Secondly, the actions are being logged and recorded. That is also a better choice, so I would like that to add. | Keep the first version as it is; or change it | Me | I agree that the attacker could in any way take the address and know that this belongs to Valmora Bank. | What the lawyer says |

**The banner text for every router:**

> This system belongs to Valmora Bank.
> Only authorized staff are allowed to use it.
> All the actions in the activities are logged and recorded.
> Any unauthorized access or attempt may lead to legal actions.

## What I did and how to repeat it

### The three captured conversations

Capture: `evidence/first.pcap`, 29 packets. DNS is packets 1 to 6, TCP and TLS 7 to 23, ping 24 to 29.

**The TCP handshake (packets 7, 8 and 9), in my own words:** The packet 7 went from staff computer to the web server with SYN flag as 072 as a sequence number, like the packet number being sent from the staff computer. In packet 8, the web server replied to the staff computer and it acknowledged by number 073 that the next packet I want is 073. This means that he has received 072, and along with that he also sent a sequence number 177, that is the packet being sent from his side. So in packet 9, staff computer sent acknowledgement flag with 178 number, acknowledging that he has received 177, and he also sent the new 073 packet, that is the sequence number of the packet 9.

**The ping's TTL (packet 25), in my own words:** The drop from 64 to 62 tells that you can say the network hops from where it passed through, or you can say the routers from which it passed through to reach the destination.

### What my agent got wrong, or left vague

I checked five claims in Wireshark: the address in the DNS reply (packet 2), the matching DNS IDs (packets 1 and 2), the site's name in packet 10, "in packets 14 to 19 the page is requested and sent", and the TTL of the ping (packets 24 and 25).

I have checked myself all the claims, and that seems right. But one claim that you mentioned: in packets 14 to 19, the page is requested and sent. We cannot be sure if the page was sent. We can infer that from the data size or packet size, but we cannot prove it or check the data inside. The rest I have checked and it seems correct.

My agent's correction after my check: packet 14 still finishes the TLS set-up (it shows Change Cipher Spec), so the claim covered too many packets. The request is most likely packet 17 and the page packet 18.

### IPv6 next to IPv4

Capture: `evidence/ipv6.pcap`. ARP is packets 1 and 2, the IPv4 ping 3 and 4, Neighbour Discovery 5 and 6, the IPv6 ping 7 and 8.

**In my own words:** The IP version 4, this sender has a MAC address and it broadcasts a message that who has this particular IP address, IP version 4 address. So the message goes to all in the network and all process, and the one which has actual IP address responds. But in case of IP version 6, it asks from a small group multicast but neighboring devices, that is normally one device. So it doesn't broadcast a message. It means the resources are being saved. If there are 200 computers, in IP version 4 every computer has to process the message, but in IP version 6 only one device which has the IP version 6 address is being addressed and it responds. Secondly, about header checksum: IP version 4, each router or each hop requires to check if the packet is okay, whereas in IP version 6 there is no such checksum because other protocols check already.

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
