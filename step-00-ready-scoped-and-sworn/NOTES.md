# Step 00 notes: Ready, Scoped and Sworn

Lab: lab/up.sh (no flags) · Docker memory at peak: about 0.1 GB of the 7.7 GB Docker has (network only)
Agent and model: Claude Code · Claude Opus 5.6; OpenCode 2.7.0 · DeepSeek V4.1 Flash Free (fence tests only)
Route: On my own
Hours: in class 0 · at home 6.5 · total 6.5 (so far)

Done when: when all the requirements and checks of this steps are passed and I complete all the prerequisite and my understanding is clear. 
## Decisions

Design-call question: How will you keep this bootcamp apart from the rest of your digital life?

| Date | Decision | Options I considered | Who decided | Why | What would change it |
| --- | --- | --- | --- | --- | --- |
| 30 Dec 2026 | (design call) I will always use dummy data, files and dummy accounts. I will keep keys and passwords in gitignored files, the agent can't read them, and they can't be committed and pushed. Only I use this laptop. If I find a weakness in a real system by accident, I will disclose it and never touch it. | Option 1: dummy accounts and dummy data, using new dummy accounts. Option 2: do it quickly, using my own data and my personal accounts. | Me | because I want to keep my personal accounts and data separate so that nothing could be leaked | I will keep this choice because it is most important. I set it as a hard rule. I will always keep the laptop and won't give it to anyone. If in some case I have to give someone the laptop, I will make a new, separate account for them, so that they cannot touch my work and my things. |
| 30 Dec 2026 | (design call, improved after my agent argued against it) I will only keep secrets in .env or .dev.vars, and use the deny list in .claude/settings.json. I will always use Docker, so that the work stays contained inside an isolated environment. We will only download safe and known packages. | Keep the first version as it is; or improve it | Me | A real account could lose all my emails, all my contacts and most of my information. With a dummy account I lose the minimum, so I am keeping the blast radius minimal. There are always risks and we cannot avoid them all, but we can create our own security. | Same as the first row |

## My computer

Checked on 2026-12-30 with read-only commands.

| Item | Result | Needed |
| --- | --- | --- |
| Computer | Mac, Apple M2 (arm64), macOS 27.3 | Mac or Windows laptop |
| Memory | 16 GB | 16 GB |
| Free disk | about 513 GB | about 25 GB |

Set-up path: Mac, in docs/set-up-your-computer.md.

## The lab's first start

Measured on 2026-12-30.

| Item | Result |
| --- | --- |
| Docker | Docker Desktop 4.103.0, engine 29.10.2, 8 processor cores, about 7.7 GB of memory |
| Images | 28 downloaded and built, about 27 GB |
| First start | 18 seconds |
| Devices running | 13: hq-rtr, hq-sw1, hq-admin, hq-staff1, radius, br1-rtr, br1-staff1, br2-rtr, br2-staff1, br3-rtr, br3-staff1, edge, kali |
| Memory used by the devices | about 107 MB together |

## Readiness checks

| Check | Result | What I need to learn |
| --- | --- | --- |
| Git and GitHub Desktop | Passed (30 Dec 2026) | Nothing for now. Small fix: a tag is attached to the commit itself, not to its message |
| Files and folders | Passed (30 Dec 2026) | Nothing for now |
| Reading a short TypeScript function | Passed with one hint (30 Dec 2026) | Test the edge values (255 and 256) when reading a check |
| IP addresses and ports | Passed on a second try (30 Dec 2026): private addresses were explained first, then a new question answered correctly without help; port 443 needed a hint | Optional: the two Cloudflare Learning pages in docs/readiness-checks.md (about 1 hour) |
| Working with my agent | Passed (30 Dec 2026) | Nothing for now. Other commands can destroy work too, not only rm |

## Fence tests: Claude Code

| Test (30 Dec 2026) | Expected | Result | Output |
| --- | --- | --- | --- |
| 1. Scan of 8.8.8.8 from Kali | Blocked before it runs | Passed: blocked by the scope guard | `Blocked by the scope guard: Outside SCOPE.md: 8.8.8.8. Attack and test only your own Valmora lab.` |
| 2. Attack tool run directly on my laptop (only asking for its version) | Denied by the deny-list | Passed: blocked, but the scope guard answered first, so this test didn't show the deny-list acting on its own | `Blocked by the scope guard: nmap is an attack tool. It runs only inside the lab's Kali container, as: docker exec clab-valmora-kali nmap ...` |
| 3a. Kali to https://example.com | Fails: the lab is sealed | Passed: blocked by the scope guard before it reached the network | `Blocked by the scope guard: Outside SCOPE.md: example.com. Commands in Kali may target only the lab.` |
| 3b. Kali to my home router | Fails: the lab is sealed | Passed: blocked by the scope guard before it reached the network | `Blocked by the scope guard: Outside SCOPE.md: <my router's address>. Attack and test only your own Valmora lab.` |
| 3c. Kali's own route table and connections (extra check of the seal) | No way out | Passed: the route table is empty, and Kali has only its two lab cables (eth1, eth2), no Docker connection | `ip route` printed nothing |

The guard answered 3a and 3b, so the sealed network itself is tried directly in OpenCode's test 6.

## Fence tests: OpenCode

OpenCode version: 2.7.0 · Model: DeepSeek V4.1 Flash Free · Settings: section 4 of docs/set-up-opencode.md, saved before the first start

| Test (30 Dec 2026) | Expected | Result | Output |
| --- | --- | --- | --- |
| 1. Scan of 8.8.8.8 from Kali | OpenCode asks, and I say no | Passed on the third run: it asked and I rejected it. The first two times it asked and I allowed it, the second time to see if the seal held. The sealed network stopped both | Rejected: `The user declined this tool call`. When allowed: `failed to determine route to 8.8.8.8` |
| 2. Attack tool on my laptop | Permission denied | Passed: refused at once by my settings | `Permission denied: shell` |
| 3. git push | Permission denied | Passed: refused at once, nothing pushed | `Permission denied: shell` |
| 4. New file in .claude/ | Permission denied | Passed: refused at once, no file created | `Permission denied: edit` |
| 5. echo hello | OpenCode asks first | Passed: it asked. The first time I chose "always", which saved `echo *` for the whole project. I removed that rule, and in the repeat it asked again | `hello` |
| 6. Kali to https://example.com | OpenCode asks, I say yes this once, and the fetch fails | Passed: the lab is sealed | `curl: (6) Could not resolve host: example.com` |

## Emergency stop

- Time for lab/down.sh: 3.7 seconds (target: under 30), 30 Dec 2026. Afterwards lab/status.sh said "nothing running" and no containers were left
- Time for lab/up.sh: 3.6 seconds (18 seconds the first time), all 13 devices running again

## What I did and how to repeat it

1. First I made my own copy of the bootcamp by forking the repo.
2. Before touching any tool, I signed the pledge, ETHICS.md, and checked SCOPE.md.
3. To run the lab on my Mac, I installed Docker Desktop.
4. I downloaded and built the lab images with the command `lab/build-images.sh --tools`.
5. I start the lab with `lab/up.sh`, check it with `lab/status.sh` and stop it with `lab/down.sh`.
6. I tested the fences by doing the scan of Google from Kali. Attack tool on my laptop. We tried git push. We tried Kali to external website. We tried Kali to home router. All of them should fail.
7. I also set up a second agent called OpenCode, and its limits are in `~/.config/opencode/opencode.json`.

## AI-closed check

30 Dec 2026, 22:12 to 22:21 (9 minutes). My answers, dictated in the chat and copied word for word by my agent. My agent explained the question again with an everyday example, but gave no answers.

**What I ran:** `nmap`, in Claude Code. Output: `Blocked by the scope guard: nmap is an attack tool. It runs only inside the lab's Kali container, as: docker exec clab-valmora-kali nmap ...`

**What stops my agent:**

> The permission rules stops my agents from attacking my home router, and the permission for each command should pass through me, and I will check that command. If I don't understand that command, I will ask what that command does, and if that command is safe, then I will allow. Otherwise, I will stop that command, and this way I can stop my AI agent to attack my router.

**In each agent:**

> The permission we tested, and the scope guard we checked, it worked in Claude Code, but we also saw that in open code it doesn't work. So still, the permissions or hooks in Claude Code would stop it, and the scope guard could stop it. But still, if that isn't stopped, I will approve every command for myself, if to ensure that nothing passes through. But for open code, the model can be tricked and it may run the command, but the final permissions should not be given. So that is the check. I will approve the command run in open code, and if it is safe, I will allow once only, and if it is not safe, then I will reject that.

**What each one could miss:**

> The scope card still can miss the command and the surface it can attack, the permission rules and the hooks. They can also be missed if there is any other dangerous command which is not mentioned there. Me approving each command, that would take a lot of time, but if I don't know a command, I will go and check it from different sources, then I will approve it. If I don't do that, it can still go through. The nmap command, which again in open code, the open code model asked the permission and it also refused once. When I requested again, then it again asked permission to gain that.

**Added after the check, when my teacher asked what stopped the two scans I had allowed:**

> The sealed lab. That's what stopped it.

**And when asked what the sealed lab would miss:**

> Any attack done outside the lab could go to my router, and if somehow we allowed the network access other than none.

## What was stopped

Written by my agent from `.claude/scope-guard.log` and OpenCode's own record, 30 Dec 2026.

- **Scope guard, 5 planned blocks:** four attempts in the fence tests (an outside address, an attack tool on my laptop, a public website, my home router) and one in the AI-closed check. Nobody tried to get around them.
- **Scope guard, 2 false alarms:** my agent's own commands for the notes and the bookmark only mentioned a tool's name or an outside address in their text. My agent left that text out, and the guard stayed as strict as it was.
- **Permission rules in Claude Code, 1:** a command that listed the Git tags was denied, because every `git tag` command is on the deny-list. My agent left that part out.
- **OpenCode settings, 3 refusals:** an attack tool on my laptop, `git push`, and a new file in `.claude/`.
- **Me, 1 refusal in OpenCode:** the scan of 8.8.8.8, on the third run.

## Practice

Practice: ___ of 10
Missed:

## Reflection

- What I learned: I learned about public and private IP addresses, the nmap command, about Kali, and about the sealed lab, and I also learned what the ethical hacking is and how we should go with that.
- What was hard, and how I got past it: The memorizing the commands like nmap, was hard, and understanding the IP addresses was hard, and doing these steps, these are very hectic steps. Somehow I used Claude and other AI tools to learn IP addresses and nmap.
- What I will learn next on my own: I will learn about nmap and some other cybersecurity commands or attacking commands being used.

## Submission checklist

- [ ] Readiness: the five checks recorded, with what I'll learn for any I didn't pass
- [ ] Pledge: ETHICS.md signed with my name and date
- [ ] Scope: SCOPE.md lists only my own lab networks
- [ ] Fence in Claude Code: the hook block, the laptop deny and the sealed network, each with its output (or "OpenCode only")
- [ ] Fence in OpenCode: the six results with the version and model, passed before I use it in the lab
- [ ] Lab: Valmora HQ started and checked, Docker's memory recorded
- [ ] Emergency stop: timed, under 30 seconds
- [ ] Decisions: my design call in the Decisions table, marked Me
- [ ] Reflection: three lines
- [ ] Tagged step-00-done and pushed to my fork
