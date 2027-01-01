#!/bin/sh
# hq-sw1: head office switch 1 (step 3). lab/up.sh runs this each time the lab starts; it is safe to run again.
# The Cisco IOS form of every setting is in ios/switching.txt.

# One bridge that keeps VLANs apart. Default VLAN 0 means "none": a port that nobody has set up carries nothing.
ip link add br0 type bridge 2>/dev/null || true
ip link set br0 type bridge vlan_filtering 1 vlan_default_pvid 0
# Spanning tree, turned on before any port joins. This switch is the root: the lowest priority wins.
ip link set br0 type bridge stp_state 1 priority 4096
ip link set br0 up

# access PORT VLAN: the port belongs to one VLAN, and its frames have no tag on the cable
# BPDU guard: devices never send spanning-tree messages, so the port shuts down if it receives one
access() {
  ip link set "$1" master br0
  bridge vlan del dev "$1" vid 1-4094 2>/dev/null || true
  bridge vlan add dev "$1" vid "$2" pvid untagged
  bridge link set dev "$1" guard on
  ip link set "$1" up
}

access eth1 50    # hq-rtr, its management address only for now (routing between VLANs comes in a later step)
access eth2 50    # hq-admin, the network admin's desktop
access eth3 10    # hq-staff1
access eth4 50    # radius, the sign-in server
access eth10 40   # dc1
access eth11 40   # files
access eth12 40   # web
access eth13 40   # mail
access eth14 40   # juice

# trunk PORT: carries only Valmora's six VLANs, each frame with its tag.
# The native VLAN is 4092, a dummy with no devices: a frame that arrives without a tag goes there and reaches nothing.
trunk() {
  ip link set "$1" master br0
  bridge vlan del dev "$1" vid 1-4094 2>/dev/null || true
  for v in 10 20 30 40 50 60; do bridge vlan add dev "$1" vid "$v"; done
  bridge vlan add dev "$1" vid 4092 pvid untagged
  ip link set "$1" up
}

# The two cables to hq-sw2 are one LACP bundle, po1. Spanning tree sees one link, so it blocks neither cable.
if ! ip link show po1 >/dev/null 2>&1; then
  ip link add po1 type bond mode 802.3ad miimon 100 lacp_rate fast
  for p in eth20 eth21; do ip link set "$p" nomaster; ip link set "$p" down; ip link set "$p" master po1; done
fi
ip link set eth20 up
ip link set eth21 up
trunk po1
