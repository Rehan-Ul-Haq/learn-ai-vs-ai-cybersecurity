#!/usr/bin/env bash
# Puts the SSH login back on Valmora's routers after lab/up.sh has rebuilt them (step 1).
# Usage: lab/configs/router-login.sh [router]...   (no name: all four)
#
# The user netadmin, the SSH settings and the SSH keys live inside each container, so a rebuild loses them.
# Each password is read from lab/secrets/<router>-netadmin.txt and goes straight into its router. It is never printed.
set -euo pipefail
cd "$(dirname "$0")/.."   # the lab folder
[ $# -gt 0 ] || set -- hq-rtr br1-rtr br2-rtr br3-rtr

for r in "$@"; do
  c="clab-valmora-$r"
  pw="secrets/$r-netadmin.txt"
  [ -s "$pw" ] || { echo "$r: no password in lab/$pw, so nothing was changed"; exit 1; }

  # A named user whose only shell is the router's own command line
  docker exec "$c" sh -c '
    grep -qx /usr/bin/vtysh /etc/shells || echo /usr/bin/vtysh >> /etc/shells
    id netadmin >/dev/null 2>&1 || adduser -D -s /usr/bin/vtysh netadmin
    addgroup netadmin frrvty 2>/dev/null || true'
  { printf 'netadmin:'; cat "$pw"; } | docker exec -i "$c" chpasswd -c sha512 >/dev/null 2>&1

  # This router's own SSH keys (the image gives every router the same ones), its settings, then SSH itself
  docker exec "$c" sh -c '
    if [ ! -f /etc/ssh/.own-keys ]; then
      rm -f /etc/ssh/ssh_host_*; ssh-keygen -A >/dev/null; touch /etc/ssh/.own-keys
    fi
    cp /etc/frr/sshd.conf /etc/ssh/sshd_config.d/valmora.conf
    /usr/sbin/sshd -t
    [ -f /run/sshd.pid ] && kill "$(cat /run/sshd.pid)" 2>/dev/null || true
    sleep 1
    /usr/sbin/sshd'
  echo "$r: netadmin and SSH are ready"
done
