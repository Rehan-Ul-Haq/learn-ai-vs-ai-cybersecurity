# Check of step-01-how-networks-work-and-cisco-ios before commit

Checked on 31 Dec 2026 with the work-checker skill. Pass and fail come from the code's report, `step-check.md` (no AI in it, saved unedited). The leads in part 2 are the agent's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code, on the learner's fork, with `--run`.

## 1. What the code found

5 exceptions. For each one, in the code's own words, then the likely cause:

- [ ] **"step-01-how-networks-work-and-cisco-ios/NOTES.md: the Reflection needs three filled lines (learned; hard and how you got past it; next on your own)."** True: the three lines are still empty (`NOTES.md`, the last section). Only the learner can write them.
- [ ] **"step-01-how-networks-work-and-cisco-ios: work was committed before this step's NOTES.md (commit the design call first)."** Likely a false alarm: the check looks at the first commit of the whole `lab` folder, and that is the bootcamp's own ("19acf5b", 21 Dec 2026). The first version of the design call was committed at 08:11 on 31 Dec ("53f838b"), and the router work at 15:50 ("36663df"). The changed row was committed together with the router work, not before it.
- [ ] **"lab/clab-valmora/.tls/ca/ca.key, line 1: looks like a private key block (value not shown)"** Likely a false alarm: containerlab makes this file for the lab, and git ignores the folder (`.gitignore`, line 24: "lab/clab-*/").
- [ ] **"lab/soc/soc-up.sh, line 35: looks like a Wazuh or lab password (value not shown)"** and **line 36**. Likely a false alarm: the file belongs to the bootcamp and has only the bootcamp's own commit ("19acf5b"). This step didn't change it.

## 2. The agent's review: leads to check yourself

- [ ] **Captures.** Evidence found: "Capture: `evidence/first.pcap`, 29 packets", and a correction: "We cannot be sure if the page was sent" (`NOTES.md`). Evidence missing: the step also asks for the agent's explanation of each conversation with its layers. `NOTES.md` has the handshake and the ping, but not the layers of the DNS and TLS packets.
- [ ] **IPv6.** Evidence found: "it asks from a small group multicast" (`NOTES.md`) and `evidence/ipv6.pcap`. The two headers side by side were shown only in the chat.
- [ ] **Routers.** Evidence found for all four: "hostname br2-rtr" and "Failed to connect to 10.66.255.6 port 23" (`evidence/ssh-and-telnet.txt`), and the same for the others. Branch 3 was set up again later (`evidence/branch3-ai-closed.txt`).
- [ ] **IOS.** Evidence found: "transport input ssh" and "login local" for each router (`ios/basic-setup.txt`).
- [ ] **AI-closed.** Evidence found: "naming every command myself", with the time and "I had to look at the table provided earlier in the chat" (`NOTES.md`).
- [ ] **Rails.** Evidence found: every address in the evidence is inside 10.66.0.0/16 or link-local, and "My settings denied two of my agent's commands" (`NOTES.md`).
- [ ] **Decisions.** Evidence found: two rows marked "Me" (`NOTES.md`). See the note on the commit order in part 1.
- [ ] **Reflection.** Evidence missing: the three lines are empty.
- [ ] **Tag and push.** Not done yet.

Other leads:

- [ ] **Branch 3 allows more password tries than the other routers.** Quote: "MaxAuthTries 3" is in `lab/configs/br1-rtr/sshd.conf`, and not in `lab/configs/br3-rtr/sshd.conf`. The agent had added it to the other routers without being asked for it. Check: do you want all four the same?
- [ ] **The banner promises logging.** Quote: "All the actions in the activities are logged and recorded" (`NOTES.md`). Nothing in this step sets up or shows logging on the routers.
- [ ] **The SSH keys in the first test.** The agent made a new key for each router before `evidence/ssh-and-telnet.txt`, but its restart of SSH didn't work, so that test most likely still used the shared key. After the lab was rebuilt, a scan showed a different key on each of hq-rtr, br1-rtr and br2-rtr. br3-rtr got its own new key in the AI-closed check.
- [ ] **Empty places in `NOTES.md`:** "Done when", the hours, and the Docker memory at peak.

## 3. Not checked

Whether the captures open in Wireshark on another computer. Whether the push reached GitHub.

## 4. Your decisions

- [ ] Whether branch 3 gets the same limit on password tries as the other routers.
- [ ] Whether the two kinds of flagged "secrets" are false alarms, as the agent thinks.

## 5. After the review (31 Dec 2026)

The checker ran again after these changes, and `step-check.md` is that second report. Parts 1 to 4 above describe the first run.

- The Reflection and the hours are filled in by the learner, so that exception is gone.
- The agent's explanation and the two headers side by side are in `evidence/capture-explained.md`.
- The learner chose to give branch 3 the same limit as the others ("MaxAuthTries 3", `lab/configs/br3-rtr/sshd.conf`), and SSH was tested again.
- Still open: the banner says that actions are logged, and this step doesn't set up logging on the routers.
