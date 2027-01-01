#!/usr/bin/env bash
# Zone test (step 3): can a device in one VLAN reach a device in another VLAN?
# Usage: tests/zones.sh   (needs lab/up.sh --servers and lab/configs/hq-addresses.sh first; takes about 30 seconds)
# It prints a matrix and ends with an error if any two zones can reach each other, or if a device doesn't answer at all.
#
# Each cell is tried twice, and it is "blocked" only if both tries fail:
#   1. from the device's own address;
#   2. from a spare address in the other zone's subnet, for a moment. Without this, different subnets and no router
#      would already stop the ping, and the test would prove nothing about the VLANs.
# The "same VLAN" line is the check of the test itself: hq-sw1 joins each VLAN for a moment and must reach its device.
set -uo pipefail
#       name     VLAN device    its address   /size spare address (not used by any device)
ZONES=("staff    10   hq-staff1 10.66.0.10    26    10.66.0.60"
       "guests   20   hq-guest1 10.66.0.70    26    10.66.0.120"
       "voice    30   hq-phone1 10.66.0.140   26    10.66.0.185"
       "servers  40   web       10.66.0.196   28    10.66.0.205"
       "mgmt     50   hq-admin  10.66.0.211   28    10.66.0.221"
       "atms     60   hq-atm1   10.66.0.226   29    10.66.0.230")
N=${#ZONES[@]}
D=$(mktemp -d)
on() { docker exec "clab-valmora-$1" sh -c "$2"; }

for z in "${ZONES[@]}"; do
  set -- $z
  on "$3" 'command -v ping' >/dev/null 2>&1 || { echo "$3 isn't running, or has no ping. Start the lab: lab/up.sh --servers"; exit 2; }
done

cleanup() {  # take every spare address and every temporary switch interface away again, even after Ctrl+C
  for a in "${ZONES[@]}"; do
    set -- $a; dev=$3; cmd=""
    for b in "${ZONES[@]}"; do set -- $b; cmd="$cmd ip addr del $6/$5 dev eth1 2>/dev/null;"; done
    on "$dev" "$cmd true" &
    set -- $a; on hq-sw1 "ip link del zt$2 2>/dev/null; bridge vlan del dev br0 vid $2 self 2>/dev/null; true" &
  done
  wait; rm -rf "$D"
}
trap cleanup EXIT
trap 'exit 130' INT TERM

same() {  # $1 zone number: hq-sw1 joins the VLAN and pings the device in it
  set -- $1 ${ZONES[$1]}
  on hq-sw1 "bridge vlan add dev br0 vid $3 self; ip link add link br0 name zt$3 type vlan id $3
    ip addr add $7/$6 dev zt$3; ip link set zt$3 up
    ping -c 3 -i 0.3 -W 1 $5" >/dev/null 2>&1 && echo reached > "$D/$1-$1" || echo "NO ANSWER" > "$D/$1-$1"
  on hq-sw1 "ip link del zt$3; bridge vlan del dev br0 vid $3 self" >/dev/null 2>&1
}
cross() {  # $1 from, $2 to
  local from=$1 to=$2 dev
  set -- ${ZONES[$from]}; dev=$3
  set -- ${ZONES[$to]}
  if on "$dev" "ping -c 2 -W 1 $4 || { ip addr add $6/$5 dev eth1 && ping -c 2 -W 1 -I $6 $4; }" >"$D/log-$from-$to" 2>&1
  then echo REACHED > "$D/$from-$to"; else echo blocked > "$D/$from-$to"; fi
  on "$dev" "ip addr del $6/$5 dev eth1" >/dev/null 2>&1
}

# The same-VLAN check first, then five rounds. In a round, every zone is tried by only one other zone.
for i in $(seq 0 $((N-1))); do same "$i" & done; wait
for r in $(seq 1 $((N-1))); do
  for i in $(seq 0 $((N-1))); do cross "$i" $(( (i+r) % N )) & done; wait
done

bad=0
echo "Valmora head office, zone test, $(date '+%Y-%m-%d %H:%M')"
echo "Each line: from this zone to the zone at the top."
echo
printf '%-10s' "from \\ to"; for z in "${ZONES[@]}"; do set -- $z; printf '%-11s' "$1"; done; echo
for i in $(seq 0 $((N-1))); do
  set -- ${ZONES[$i]}; printf '%-10s' "$1"
  for j in $(seq 0 $((N-1))); do
    if [ "$i" = "$j" ]; then printf '%-11s' "-"; else
      c=$(cat "$D/$i-$j"); [ "$c" = blocked ] || bad=1; printf '%-11s' "$c"; fi
  done; echo
done
printf '%-10s' "same VLAN"; for i in $(seq 0 $((N-1))); do c=$(cat "$D/$i-$i"); [ "$c" = reached ] || bad=1; printf '%-11s' "$c"; done; echo
echo
if [ "$bad" = 0 ]; then echo "PASS: no zone reaches another, and every device answers inside its own VLAN."
else echo "FAIL: look for REACHED or NO ANSWER above."; fi
exit "$bad"
