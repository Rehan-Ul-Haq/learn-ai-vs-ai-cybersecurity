# Lesson progress

A bookmark for the teacher agent. Not graded, and not evidence that anything is done.

- **Step:** 01, How networks work and Cisco IOS, opened on 31 Dec 2026. Step 00 finished on 30 Dec 2026
- **Last piece finished:** Step 01 instruction 7: br1-rtr restarted, running configuration identical, temporary address lost (evidence/restart-br1.txt); lab/configs/router-login.sh puts netadmin and SSH back after a rebuild. Virtual cables and the four show commands explained
- **Next:** learner commits instructions 3 to 7; then a short review of the commands, then instruction 8, the AI-closed set-up of branch 3 (the learner names every command). The "Done when" line in NOTES.md is still empty
- **Pace:** explain with an example first, then ask one short question; only what the step requires, no topics from later steps
- **Lab:** docker is in ~/.docker/bin; start with lab/up.sh --servers. After a Docker or Mac restart the cables and temporary addresses are gone: run up.sh, then lab/configs/router-login.sh. Temporary: hq-admin 10.66.1.20, hq-rtr 10.66.1.1 and 10.66.255.1, .5, .9; br1-rtr .2, br2-rtr .6, br3-rtr .10 (all /30)
- **Check again later:** private and public addresses, once more in Step 01 or 02; a port names a program, not a direction; TCP sequence numbers count bytes, not packets
- **Check again later:** in OpenCode, check each target against SCOPE.md and approve once, never always
- **Offer later:** after the capture works, draft an issue for the maintainers: Step 01 needs starter addresses, DNS, HTTPS and --servers, and no step sets up HTTPS on the web server; also instruction 7 (a restarted container loses its cables), and the shared SSH host keys and open port 2623 in the router image
