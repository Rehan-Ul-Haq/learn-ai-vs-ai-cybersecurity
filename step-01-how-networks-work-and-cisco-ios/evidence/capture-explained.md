# The captures, explained layer by layer

Written by the agent (Claude Code). The learner's own explanations and corrections are in `../NOTES.md`.

`first.pcap` was recorded on the head office router's staff-side port (`eth1`) for 30 seconds, and keeps only the staff computer's own packets. The addresses, the DNS name and the test certificate were temporary.

| Device | IPv4 address |
| --- | --- |
| Staff computer | 10.66.1.10 |
| Head office router, which also answered DNS | 10.66.1.1 |
| Web server | 10.66.2.10 |
| Branch 1 computer | 10.66.101.10 |

## 1. The name lookup (packets 1 to 6)

| Layer | Field | Packet 1, the question | Packet 2, the reply |
| --- | --- | --- | --- |
| Ethernet | Source and destination MAC | aa:c1:ab:99:0d:27 to aa:c1:ab:b3:20:ee | the other way round |
| IP | Source and destination address | 10.66.1.10 to 10.66.1.1 | 10.66.1.1 to 10.66.1.10 |
| UDP | Source and destination port | 52949 to 53 | 53 to 52949 |
| DNS | Transaction ID | 0x74e5 | 0x74e5 |
| DNS | Content | web.valmora.lab, type A? | 10.66.2.10 |

Packets 3 to 6 are the web program's own lookup: one question for an IPv4 address (A) and one for an IPv6 address (AAAA). Only the first has an answer.

## 2. The web page over HTTPS (packets 7 to 23)

Every packet here has Ethernet, IP (10.66.1.10 and 10.66.2.10) and TCP (ports 58536 and 443). Some also carry TLS.

| Packets | Layer that matters | What the fields show |
| --- | --- | --- |
| 7 to 9 | TCP | The handshake: SYN, then SYN and ACK, then ACK |
| 10 | TLS | Client Hello: the site's name (server_name: web.valmora.lab) can be read |
| 12 | TLS | Server Hello: TLS 1.3 (0x0304) and the cipher suite 0x1302 |
| 14 | TLS | The computer finishes the TLS set-up (Change Cipher Spec) |
| 15 to 19 | TLS | Application Data, encrypted. Packet 17 is most likely the request and packet 18 the page |
| 20 to 23 | TCP | Both sides close the connection (FIN and ACK) |

The other packets (11 and 13) only say "received" (ACK). The word "Valmora" from the page can't be found anywhere in the capture, because the page is encrypted.

## 3. The ping to branch 1 (packets 24 to 29)

| Layer | Field | Packet 24, the request | Packet 25, the reply |
| --- | --- | --- | --- |
| IP | Source and destination address | 10.66.1.10 to 10.66.101.10 | 10.66.101.10 to 10.66.1.10 |
| IP | Time to Live | 64 | 62, after two routers |
| ICMP | Type | Echo request | Echo reply |

There is no TCP or UDP in a ping, so there are no ports.

## 4. IPv4 next to IPv6 (`ipv6.pcap`, packets 3 and 7)

Recorded on branch 1's router, port `eth2`. Both packets are pings from the branch 1 computer to its router.

| Field | IPv4 (packet 3) | IPv6 (packet 7) |
| --- | --- | --- |
| Version | 4 | 6 |
| Source | 10.66.101.10 | fe80::a8c1:abff:fe7b:cc34 |
| Destination | 10.66.101.1 | fe80::a8c1:abff:fe55:cd6a, the router's link-local address |
| Limit on routers | Time to Live: 64 | Hop Limit: 64 |
| What is inside | Protocol: ICMP (1) | Next Header: ICMPv6 (58) |
| Length | Total Length: 84 | Payload Length: 64 |
| Header checksum | Yes: 0x04ea | None |

IPv6 has no broadcast. In place of ARP it uses Neighbour Discovery, sent to a multicast group:

| | IPv4: ARP (packet 1) | IPv6: Neighbour Solicitation (packet 5) |
| --- | --- | --- |
| Question | Who has 10.66.101.1? | Who has fe80::a8c1:abff:fe55:cd6a? |
| Sent to | ff:ff:ff:ff:ff:ff, every device | ff02::1:ff55:cd6a, a small group |
| Answer | Packet 2 | Packet 6, a Neighbour Advertisement |
