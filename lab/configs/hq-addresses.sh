#!/usr/bin/env bash
# Gives head office's devices their addresses from the step 2 plan (step-02-address-plan-and-subnetting/plan-ipv4.md).
# Usage: lab/configs/hq-addresses.sh   (after lab/up.sh --servers; safe to run again)
# A rebuild loses addresses, so run this after each lab/up.sh. No default routes: nothing routes between VLANs yet.
set -euo pipefail
put() { docker exec "clab-valmora-$1" sh -ec "ip -4 addr flush dev eth1; ip addr add $2 dev eth1"; echo "  $1 $2"; }

put hq-staff1 10.66.0.10/26    # VLAN 10 staff
put hq-staff2 10.66.0.11/26
put hq-guest1 10.66.0.70/26    # VLAN 20 guests
put hq-phone1 10.66.0.140/26   # VLAN 30 voice
put dc1 10.66.0.194/28         # VLAN 40 servers
put files 10.66.0.195/28
put web 10.66.0.196/28
put mail 10.66.0.197/28
# juice has no shell, so a helper container that shares its network sets the address, and then it is removed
docker run --rm --network container:clab-valmora-juice --cap-add NET_ADMIN valmora/switch:2027.03 \
  sh -ec "ip -4 addr flush dev eth1; ip addr add 10.66.0.198/28 dev eth1"; echo "  juice 10.66.0.198/28"
put hq-rtr 10.66.0.209/28      # VLAN 50 management
put radius 10.66.0.210/28
put hq-admin 10.66.0.211/28
put hq-atm1 10.66.0.226/29     # VLAN 60 ATMs
