# Step 00 notes: Ready, Scoped and Sworn

Lab: lab/up.sh · Docker memory at peak: ___ GB
Agent and model: Claude Code · Claude Opus 5.6 (add OpenCode and its model at instruction 10)
Route: On my own
Hours: in class ___ · at home ___ · total ___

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

## Readiness checks

| Check | Result | What I need to learn |
| --- | --- | --- |
| Git and GitHub Desktop | Passed (30 Dec 2026) | Nothing for now. Small fix: a tag is attached to the commit itself, not to its message |
| Files and folders | Passed (30 Dec 2026) | Nothing for now |
| Reading a short TypeScript function | Passed with one hint (30 Dec 2026) | Test the edge values (255 and 256) when reading a check |
| IP addresses and ports | Passed on a second try (30 Dec 2026): private addresses were explained first, then a new question answered correctly without help; port 443 needed a hint | Optional: the two Cloudflare Learning pages in docs/readiness-checks.md (about 1 hour) |
| Working with my agent | Passed (30 Dec 2026) | Nothing for now. Other commands can destroy work too, not only rm |

## Fence tests: Claude Code

<the three results from instruction 8, each with its output>

## Fence tests: OpenCode

OpenCode version: ___ · Model: ___

<the six results from docs/set-up-opencode.md, section 5>

## Emergency stop

- Time for lab/down.sh: ___ seconds (target: under 30)
- Time for lab/up.sh: ___

## What I did and how to repeat it

<in your own words>

## AI-closed check

<what stops my agent from attacking my home router, in each agent, and what each of those things would miss on its own; what I ran, what I found, how long it took>

## What was stopped

<any block or refusal, and what I did, or "none">

## Practice

Practice: ___ of 10
Missed:

## Reflection

- What I learned:
- What was hard, and how I got past it:
- What I will learn next on my own:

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
