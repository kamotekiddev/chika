#!/usr/bin/env bash
# Checks the pages and guards that work without a session, against a
# running server: `npm run build && npm start`, then `npm run smoke`.
# It sends no data that would write to the database.
set -u
BASE="${1:-http://localhost:3000}"
fail=0

expect() { # expect <status> <path> [curl args...]
  local want="$1" path="$2"; shift 2
  local got
  got=$(curl -s -o /dev/null -w "%{http_code}" "$@" "$BASE$path")
  if [ "$got" = "$want" ]; then echo "ok   $want $path"
  else echo "FAIL $path: wanted $want, got $got"; fail=1; fi
}

for path in / /sign-up /privacy /terms /robots.txt /sitemap.xml \
  /manifest.webmanifest /opengraph-image /twitter-image /icon.svg; do
  expect 200 "$path"
done
expect 404 /no-such-page

# Signed-out visitors to app pages are sent to the sign-in page.
for path in /chats /people; do
  loc=$(curl -s -o /dev/null -w "%{redirect_url}" "$BASE$path")
  case "$loc" in
    *callbackUrl=*) echo "ok   redirect $path" ;;
    *) echo "FAIL $path: wanted a redirect to sign-in, got '$loc'"; fail=1 ;;
  esac
done

# API routes refuse requests without a session.
expect 401 /api/pusher/auth -X POST -d "socket_id=1.1&channel_name=presence-messenger"
expect 401 /api/conversations -X POST -H "Content-Type: application/json" -d "{}"
expect 401 /api/messages -X POST -H "Content-Type: application/json" -d "{}"

exit $fail
