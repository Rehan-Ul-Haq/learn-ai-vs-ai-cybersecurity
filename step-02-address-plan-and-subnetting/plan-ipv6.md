# Valmora IPv6 address plan

Written by my agent from my design in [NOTES.md](NOTES.md): group 3 is the branch, and group 4 is the subnet ID. The company is made up.

## How to read an address

An address has 8 groups of 16 bits. The first four are the network part, and the last four are the interface ID.

| Groups | Used for | Value |
| --- | --- | --- |
| 1 and 2 | Valmora's block, `fd66::/32` | `fd66:0` |
| 3 | The site | Head office 0, branch 1 to 40 |
| 4 | The subnet ID | 1 staff, 2 guests, 3 voice, 4 servers, 5 management, 6 ATMs |
| 5 to 8 | The interface ID | 1 for the router, 2 and up for devices |

For example, in the staff subnet of branch 5 the router is `fd66:0:5:1::1`, and the first device is `fd66:0:5:1::2`.

The groups are hexadecimal, but the site number is written with its ordinary digits: branch 17 is `17`. So the branch can be read at a glance, and values with a to f are left unused.

## Why these sizes

- **A `/48` for each site.** It leaves group 4 free, which is 65,536 possible subnets. Six are used, so no spare number is needed for growth as in IPv4.
- **A `/64` for each subnet.** It is the normal size in IPv6, and devices need it to build their own addresses. No subnet can become too small.

## Summary routes

| Covers | Route |
| --- | --- |
| One site | its `/48` |
| All of Valmora | `fd66::/32` |

### How the /48 of branch 17 covers its subnets

Its route is `fd66:0:17::/48`. A `/48` fixes groups 1 to 3 and leaves group 4 open. All six subnets start with `fd66:0:17`, so the one route covers them all:

| Subnet | Address | First three groups |
| --- | --- | --- |
| Staff | `fd66:0:17:1::/64` | `fd66:0:17` |
| Guests | `fd66:0:17:2::/64` | `fd66:0:17` |
| Voice | `fd66:0:17:3::/64` | `fd66:0:17` |
| Servers | `fd66:0:17:4::/64` | `fd66:0:17` |
| Management | `fd66:0:17:5::/64` | `fd66:0:17` |
| ATMs | `fd66:0:17:6::/64` | `fd66:0:17` |

## Two kinds of address on every network card

| Kind | Starts with | Works | Used for |
| --- | --- | --- | --- |
| Unique local | `fd` | Across all of Valmora, never on the internet | Every address in this plan |
| Link-local | `fe80` | Only inside one subnet; a router never passes it on | Made by each device itself; used to find neighbours and by routers to talk to each other |

Link-local addresses are not in the plan, because nobody assigns them. A real company would also choose the digits after `fd` at random, so that its block is very unlikely to clash with another company's. The lab uses the fixed block in `SCOPE.md`.

## The subnets

| Site | Summary route | Staff | Guests | Voice | Servers | Management | ATMs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Head office | `fd66::/48` | `fd66:0:0:1::/64` | `fd66:0:0:2::/64` | `fd66:0:0:3::/64` | `fd66:0:0:4::/64` | `fd66:0:0:5::/64` | `fd66:0:0:6::/64` |
| Branch 1 | `fd66:0:1::/48` | `fd66:0:1:1::/64` | `fd66:0:1:2::/64` | `fd66:0:1:3::/64` | `fd66:0:1:4::/64` | `fd66:0:1:5::/64` | `fd66:0:1:6::/64` |
| Branch 2 | `fd66:0:2::/48` | `fd66:0:2:1::/64` | `fd66:0:2:2::/64` | `fd66:0:2:3::/64` | `fd66:0:2:4::/64` | `fd66:0:2:5::/64` | `fd66:0:2:6::/64` |
| Branch 3 | `fd66:0:3::/48` | `fd66:0:3:1::/64` | `fd66:0:3:2::/64` | `fd66:0:3:3::/64` | `fd66:0:3:4::/64` | `fd66:0:3:5::/64` | `fd66:0:3:6::/64` |
| Branch 4 | `fd66:0:4::/48` | `fd66:0:4:1::/64` | `fd66:0:4:2::/64` | `fd66:0:4:3::/64` | `fd66:0:4:4::/64` | `fd66:0:4:5::/64` | `fd66:0:4:6::/64` |
| Branch 5 | `fd66:0:5::/48` | `fd66:0:5:1::/64` | `fd66:0:5:2::/64` | `fd66:0:5:3::/64` | `fd66:0:5:4::/64` | `fd66:0:5:5::/64` | `fd66:0:5:6::/64` |
| Branch 6 | `fd66:0:6::/48` | `fd66:0:6:1::/64` | `fd66:0:6:2::/64` | `fd66:0:6:3::/64` | `fd66:0:6:4::/64` | `fd66:0:6:5::/64` | `fd66:0:6:6::/64` |
| Branch 7 | `fd66:0:7::/48` | `fd66:0:7:1::/64` | `fd66:0:7:2::/64` | `fd66:0:7:3::/64` | `fd66:0:7:4::/64` | `fd66:0:7:5::/64` | `fd66:0:7:6::/64` |
| Branch 8 | `fd66:0:8::/48` | `fd66:0:8:1::/64` | `fd66:0:8:2::/64` | `fd66:0:8:3::/64` | `fd66:0:8:4::/64` | `fd66:0:8:5::/64` | `fd66:0:8:6::/64` |
| Branch 9 | `fd66:0:9::/48` | `fd66:0:9:1::/64` | `fd66:0:9:2::/64` | `fd66:0:9:3::/64` | `fd66:0:9:4::/64` | `fd66:0:9:5::/64` | `fd66:0:9:6::/64` |
| Branch 10 | `fd66:0:10::/48` | `fd66:0:10:1::/64` | `fd66:0:10:2::/64` | `fd66:0:10:3::/64` | `fd66:0:10:4::/64` | `fd66:0:10:5::/64` | `fd66:0:10:6::/64` |
| Branch 11 | `fd66:0:11::/48` | `fd66:0:11:1::/64` | `fd66:0:11:2::/64` | `fd66:0:11:3::/64` | `fd66:0:11:4::/64` | `fd66:0:11:5::/64` | `fd66:0:11:6::/64` |
| Branch 12 | `fd66:0:12::/48` | `fd66:0:12:1::/64` | `fd66:0:12:2::/64` | `fd66:0:12:3::/64` | `fd66:0:12:4::/64` | `fd66:0:12:5::/64` | `fd66:0:12:6::/64` |
| Branch 13 | `fd66:0:13::/48` | `fd66:0:13:1::/64` | `fd66:0:13:2::/64` | `fd66:0:13:3::/64` | `fd66:0:13:4::/64` | `fd66:0:13:5::/64` | `fd66:0:13:6::/64` |
| Branch 14 | `fd66:0:14::/48` | `fd66:0:14:1::/64` | `fd66:0:14:2::/64` | `fd66:0:14:3::/64` | `fd66:0:14:4::/64` | `fd66:0:14:5::/64` | `fd66:0:14:6::/64` |
| Branch 15 | `fd66:0:15::/48` | `fd66:0:15:1::/64` | `fd66:0:15:2::/64` | `fd66:0:15:3::/64` | `fd66:0:15:4::/64` | `fd66:0:15:5::/64` | `fd66:0:15:6::/64` |
| Branch 16 | `fd66:0:16::/48` | `fd66:0:16:1::/64` | `fd66:0:16:2::/64` | `fd66:0:16:3::/64` | `fd66:0:16:4::/64` | `fd66:0:16:5::/64` | `fd66:0:16:6::/64` |
| Branch 17 | `fd66:0:17::/48` | `fd66:0:17:1::/64` | `fd66:0:17:2::/64` | `fd66:0:17:3::/64` | `fd66:0:17:4::/64` | `fd66:0:17:5::/64` | `fd66:0:17:6::/64` |
| Branch 18 | `fd66:0:18::/48` | `fd66:0:18:1::/64` | `fd66:0:18:2::/64` | `fd66:0:18:3::/64` | `fd66:0:18:4::/64` | `fd66:0:18:5::/64` | `fd66:0:18:6::/64` |
| Branch 19 | `fd66:0:19::/48` | `fd66:0:19:1::/64` | `fd66:0:19:2::/64` | `fd66:0:19:3::/64` | `fd66:0:19:4::/64` | `fd66:0:19:5::/64` | `fd66:0:19:6::/64` |
| Branch 20 | `fd66:0:20::/48` | `fd66:0:20:1::/64` | `fd66:0:20:2::/64` | `fd66:0:20:3::/64` | `fd66:0:20:4::/64` | `fd66:0:20:5::/64` | `fd66:0:20:6::/64` |
| Branch 21 | `fd66:0:21::/48` | `fd66:0:21:1::/64` | `fd66:0:21:2::/64` | `fd66:0:21:3::/64` | `fd66:0:21:4::/64` | `fd66:0:21:5::/64` | `fd66:0:21:6::/64` |
| Branch 22 | `fd66:0:22::/48` | `fd66:0:22:1::/64` | `fd66:0:22:2::/64` | `fd66:0:22:3::/64` | `fd66:0:22:4::/64` | `fd66:0:22:5::/64` | `fd66:0:22:6::/64` |
| Branch 23 | `fd66:0:23::/48` | `fd66:0:23:1::/64` | `fd66:0:23:2::/64` | `fd66:0:23:3::/64` | `fd66:0:23:4::/64` | `fd66:0:23:5::/64` | `fd66:0:23:6::/64` |
| Branch 24 | `fd66:0:24::/48` | `fd66:0:24:1::/64` | `fd66:0:24:2::/64` | `fd66:0:24:3::/64` | `fd66:0:24:4::/64` | `fd66:0:24:5::/64` | `fd66:0:24:6::/64` |
| Branch 25 | `fd66:0:25::/48` | `fd66:0:25:1::/64` | `fd66:0:25:2::/64` | `fd66:0:25:3::/64` | `fd66:0:25:4::/64` | `fd66:0:25:5::/64` | `fd66:0:25:6::/64` |
| Branch 26 | `fd66:0:26::/48` | `fd66:0:26:1::/64` | `fd66:0:26:2::/64` | `fd66:0:26:3::/64` | `fd66:0:26:4::/64` | `fd66:0:26:5::/64` | `fd66:0:26:6::/64` |
| Branch 27 | `fd66:0:27::/48` | `fd66:0:27:1::/64` | `fd66:0:27:2::/64` | `fd66:0:27:3::/64` | `fd66:0:27:4::/64` | `fd66:0:27:5::/64` | `fd66:0:27:6::/64` |
| Branch 28 | `fd66:0:28::/48` | `fd66:0:28:1::/64` | `fd66:0:28:2::/64` | `fd66:0:28:3::/64` | `fd66:0:28:4::/64` | `fd66:0:28:5::/64` | `fd66:0:28:6::/64` |
| Branch 29 | `fd66:0:29::/48` | `fd66:0:29:1::/64` | `fd66:0:29:2::/64` | `fd66:0:29:3::/64` | `fd66:0:29:4::/64` | `fd66:0:29:5::/64` | `fd66:0:29:6::/64` |
| Branch 30 | `fd66:0:30::/48` | `fd66:0:30:1::/64` | `fd66:0:30:2::/64` | `fd66:0:30:3::/64` | `fd66:0:30:4::/64` | `fd66:0:30:5::/64` | `fd66:0:30:6::/64` |
| Branch 31 | `fd66:0:31::/48` | `fd66:0:31:1::/64` | `fd66:0:31:2::/64` | `fd66:0:31:3::/64` | `fd66:0:31:4::/64` | `fd66:0:31:5::/64` | `fd66:0:31:6::/64` |
| Branch 32 | `fd66:0:32::/48` | `fd66:0:32:1::/64` | `fd66:0:32:2::/64` | `fd66:0:32:3::/64` | `fd66:0:32:4::/64` | `fd66:0:32:5::/64` | `fd66:0:32:6::/64` |
| Branch 33 | `fd66:0:33::/48` | `fd66:0:33:1::/64` | `fd66:0:33:2::/64` | `fd66:0:33:3::/64` | `fd66:0:33:4::/64` | `fd66:0:33:5::/64` | `fd66:0:33:6::/64` |
| Branch 34 | `fd66:0:34::/48` | `fd66:0:34:1::/64` | `fd66:0:34:2::/64` | `fd66:0:34:3::/64` | `fd66:0:34:4::/64` | `fd66:0:34:5::/64` | `fd66:0:34:6::/64` |
| Branch 35 | `fd66:0:35::/48` | `fd66:0:35:1::/64` | `fd66:0:35:2::/64` | `fd66:0:35:3::/64` | `fd66:0:35:4::/64` | `fd66:0:35:5::/64` | `fd66:0:35:6::/64` |
| Branch 36 | `fd66:0:36::/48` | `fd66:0:36:1::/64` | `fd66:0:36:2::/64` | `fd66:0:36:3::/64` | `fd66:0:36:4::/64` | `fd66:0:36:5::/64` | `fd66:0:36:6::/64` |
| Branch 37 | `fd66:0:37::/48` | `fd66:0:37:1::/64` | `fd66:0:37:2::/64` | `fd66:0:37:3::/64` | `fd66:0:37:4::/64` | `fd66:0:37:5::/64` | `fd66:0:37:6::/64` |
| Branch 38 | `fd66:0:38::/48` | `fd66:0:38:1::/64` | `fd66:0:38:2::/64` | `fd66:0:38:3::/64` | `fd66:0:38:4::/64` | `fd66:0:38:5::/64` | `fd66:0:38:6::/64` |
| Branch 39 | `fd66:0:39::/48` | `fd66:0:39:1::/64` | `fd66:0:39:2::/64` | `fd66:0:39:3::/64` | `fd66:0:39:4::/64` | `fd66:0:39:5::/64` | `fd66:0:39:6::/64` |
| Branch 40 | `fd66:0:40::/48` | `fd66:0:40:1::/64` | `fd66:0:40:2::/64` | `fd66:0:40:3::/64` | `fd66:0:40:4::/64` | `fd66:0:40:5::/64` | `fd66:0:40:6::/64` |

## Links between routers

Suggested by my agent, as in the IPv4 plan: site number 254 is kept for the links, and group 4 is the branch. The head office end has interface ID 1, and the branch end has 2.

| Link to | Subnet |
| --- | --- |
| Branch 1 | `fd66:0:254:1::/64` |
| Branch 2 | `fd66:0:254:2::/64` |
| Branch 3 | `fd66:0:254:3::/64` |
| Branch 4 | `fd66:0:254:4::/64` |
| Branch 5 | `fd66:0:254:5::/64` |
| Branch 6 | `fd66:0:254:6::/64` |
| Branch 7 | `fd66:0:254:7::/64` |
| Branch 8 | `fd66:0:254:8::/64` |
| Branch 9 | `fd66:0:254:9::/64` |
| Branch 10 | `fd66:0:254:10::/64` |
| Branch 11 | `fd66:0:254:11::/64` |
| Branch 12 | `fd66:0:254:12::/64` |
| Branch 13 | `fd66:0:254:13::/64` |
| Branch 14 | `fd66:0:254:14::/64` |
| Branch 15 | `fd66:0:254:15::/64` |
| Branch 16 | `fd66:0:254:16::/64` |
| Branch 17 | `fd66:0:254:17::/64` |
| Branch 18 | `fd66:0:254:18::/64` |
| Branch 19 | `fd66:0:254:19::/64` |
| Branch 20 | `fd66:0:254:20::/64` |
| Branch 21 | `fd66:0:254:21::/64` |
| Branch 22 | `fd66:0:254:22::/64` |
| Branch 23 | `fd66:0:254:23::/64` |
| Branch 24 | `fd66:0:254:24::/64` |
| Branch 25 | `fd66:0:254:25::/64` |
| Branch 26 | `fd66:0:254:26::/64` |
| Branch 27 | `fd66:0:254:27::/64` |
| Branch 28 | `fd66:0:254:28::/64` |
| Branch 29 | `fd66:0:254:29::/64` |
| Branch 30 | `fd66:0:254:30::/64` |
| Branch 31 | `fd66:0:254:31::/64` |
| Branch 32 | `fd66:0:254:32::/64` |
| Branch 33 | `fd66:0:254:33::/64` |
| Branch 34 | `fd66:0:254:34::/64` |
| Branch 35 | `fd66:0:254:35::/64` |
| Branch 36 | `fd66:0:254:36::/64` |
| Branch 37 | `fd66:0:254:37::/64` |
| Branch 38 | `fd66:0:254:38::/64` |
| Branch 39 | `fd66:0:254:39::/64` |
| Branch 40 | `fd66:0:254:40::/64` |
