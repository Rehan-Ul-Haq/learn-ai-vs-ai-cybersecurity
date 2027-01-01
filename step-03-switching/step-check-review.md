# Check of step-03-switching before commit

Checked on 1 January 2027 with the work-checker skill. Pass and fail come from the code's report, `step-check.md` (no AI in it, saved unedited). The leads in part 2 are the agent's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code, with `--run`.

## 1. What the code found

The first run had 5 exceptions, and the last run has 4, because the Reflection is now filled in. For each one, in the code's own words, then the likely cause:

- [ ] **"step-03-switching/NOTES.md: the Reflection needs three filled lines (learned; hard and how you got past it; next on your own)."** It was real in the first run, and it is fixed.
- [ ] **"step-03-switching: work was committed before this step's NOTES.md (commit the design call first)."** Likely a false alarm: the older commits in this folder are the bootcamp's own README. The design call is commit `cd3de2a`, and all of this step's building is still uncommitted; check it in GitHub Desktop's History.
- [ ] **"lab/clab-valmora/.tls/ca/ca.key, line 1: looks like a private key block (value not shown)"**. Likely a false alarm: containerlab makes this file when the lab starts, and git ignores it (`.gitignore`, line 25). Check that it is not in the list of changed files.
- [ ] **"lab/soc/soc-up.sh, line 35: looks like a Wazuh or lab password (value not shown)"** and **line 36**. Likely a false alarm: the bootcamp's own script, unchanged in this step, and the values come from a variable or a command.

## 2. The agent's review: leads to check yourself

- [ ] **VLANs.** Evidence found: "access eth3 10    # hq-staff1" (`lab/configs/hq-sw1/apply.sh`) and "access eth1 20    # hq-guest1, a guest's laptop" (`lab/configs/hq-sw2/apply.sh`).
- [ ] **Trunk.** Evidence found: "for v in 10 20 30 40 50 60" and "vid 4092 pvid untagged" (both `apply.sh` files), and "ethertype 802.1Q (0x8100), length 46: vlan 10" (`evidence/trunk-tag.txt`).
- [ ] **Spanning tree.** Evidence found: "eth21 state=blocking" on hq-sw2 (`evidence/spanning-tree.txt`), and "port 4 on hq-sw2: disabled" (`evidence/bpdu-guard.txt`).
- [ ] **LACP.** Evidence found: "100 packets transmitted, 100 received, 0% packet loss" for each cable (`evidence/lacp-failover.txt`).
- [ ] **Zones.** Evidence found: "PASS: no zone reaches another" (`evidence/zones.txt`).
- [ ] **AI-closed.** Evidence found: "1 Jan 2027, how long it took: 156 seconds" (`NOTES.md`).
- [ ] **Rails.** Evidence found: "My settings denied one of my agent's commands" (`NOTES.md`, What was stopped).
- [ ] **Decisions.** Evidence found: two rows marked "Me" (`NOTES.md`).
- [ ] **Reflection.** Evidence found: "The hard part was the loop." (`NOTES.md`).
- [ ] **Tag.** Not yet, because you tag after the commit.

Then any other lead:

- [ ] **Classic spanning tree, not Rapid.** The step asks for Rapid STP, and the lab's Linux bridge runs the older version. Quote: "The Linux bridge runs the older standard, 802.1D" (`ios/switching.txt`, section 5). It is now in `NOTES.md`, under "How to repeat it".

## 3. Not checked

Whether the whole lab comes back from a fresh `lab/up.sh --servers` with the final switch settings: the lab was rebuilt once in this step, before the trunk, spanning tree and the bundle were added.

## 4. Your decisions

- [ ] Whether you agree that the four exceptions above are false alarms.
