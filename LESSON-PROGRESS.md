# Lesson progress

A bookmark for the teacher agent. Not graded, and not evidence that anything is done.

- **Step:** 01 finished on 31 Dec 2026 (learner commits, tags step-01-done and pushes). Next is Step 02, Address plan and subnetting
- **Last piece finished:** Step 01, all instructions, the checker and the teacher talk
- **Next:** open Step 02. Practice questions for Steps 00 and 01 are optional and not done yet
- **Pace:** explain with an example first, then ask one short question; only what the step requires, no topics from later steps. When a question is not clear, reword it and do not give the answer
- **Lab:** docker is in ~/.docker/bin; start with lab/up.sh --servers. After a Docker or Mac restart the cables and temporary addresses are gone: run up.sh, then lab/configs/router-login.sh. Temporary: hq-admin 10.66.1.20, hq-rtr 10.66.1.1 and 10.66.255.1, .5, .9; br1-rtr .2, br2-rtr .6, br3-rtr .10 (all /30)
- **Check again later:** private and public addresses, once more in Step 01 or 02; a port names a program, not a direction; TCP sequence numbers count bytes, not packets; the order of the router commands from memory
- **Check again later:** in OpenCode, check each target against SCOPE.md and approve once, never always
- **Offer later:** after the capture works, draft an issue for the maintainers: Step 01 needs starter addresses, DNS, HTTPS and --servers, and no step sets up HTTPS on the web server; also instruction 7 (a restarted container loses its cables), and the shared SSH host keys and open port 2623 in the router image
