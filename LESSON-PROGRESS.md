# Lesson progress

A bookmark for the teacher agent. Not graded, and not evidence that anything is done.

- **Step:** 02, Address plan and subnetting, opened on 31 Dec 2026. Step 01 is finished and committed (ask the learner to confirm the step-01-done tag; git tag is denied to the agent)
- **Last piece finished:** Step 02, instruction 5: plan-ipv6.md written from the learner's design (group 3 the site, group 4 the subnet ID: staff 1, guests 2, voice 3, servers 4, management 5, ATMs 6; links in site 254, the agent's suggestion). Before that: IPv4 plan drafted, checked and fixed; tools/subnet/ built, 14 tests pass
- **Next:** the learner reads one branch route in the IPv6 plan, hears link-local and unique local in short, and commits; then NetBox (6), the speed drill (8) and the AI-closed check (10). Hand answers: 1 of 10. Take the other nine from the drill, on new subnets, and add them to NOTES.md and tools/subnet/test/hand-answers.ts. "Done when" in NOTES.md is still blank. Practice questions for Steps 00 and 01 are optional and not done yet
- **Pace:** explain with an example first, then ask one short question; only what the step requires, no topics from later steps. When a question is not clear, reword it and do not give the answer
- **Lab:** docker is in ~/.docker/bin; start with lab/up.sh --servers. After a Docker or Mac restart the cables and temporary addresses are gone: run up.sh, then lab/configs/router-login.sh. Temporary: hq-admin 10.66.1.20, hq-rtr 10.66.1.1 and 10.66.255.1, .5, .9; br1-rtr .2, br2-rtr .6, br3-rtr .10 (all /30)
- **Check again later:** private and public addresses, once more in Step 01 or 02; a port names a program, not a direction; TCP sequence numbers count bytes, not packets; the order of the router commands from memory; add up total sizes, not usable addresses, when sizing a block; the third number can be 0 to 255, because network and broadcast addresses belong to each subnet, not to the third number
- **Check again later:** in OpenCode, check each target against SCOPE.md and approve once, never always
- **Offer later:** after the capture works, draft an issue for the maintainers: Step 01 needs starter addresses, DNS, HTTPS and --servers, and no step sets up HTTPS on the web server; also instruction 7 (a restarted container loses its cables), and the shared SSH host keys and open port 2623 in the router image
