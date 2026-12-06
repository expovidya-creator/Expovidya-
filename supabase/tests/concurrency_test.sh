#!/usr/bin/env bash
# ExpoVidya — concurrency tests for Owner safety (DISPOSABLE/LOCAL DB ONLY).
# Opens two real database sessions at the same time:
#   1. two people run bootstrap_owner.sql at the same moment -> exactly 1 owner
#   2. two owners each demote themselves at the same moment  -> 1 owner remains
#   3. two owners demote each other at the same moment       -> >=1 owner remains
# Usage: concurrency_test.sh "<psql connection args>"   (database must already
#        have the 4 migrations and the Supabase stand-in schema)
set -u
PSQL="psql ${1:--h /tmp/pgtest -p 5499 -U postgres -d evtest} -X -q -v ON_ERROR_STOP=1"
DIR="$(cd "$(dirname "$0")/.." && pwd)"
X=a0000000-0000-4000-8000-000000000001; Y=a0000000-0000-4000-8000-000000000002
SX=b0000000-0000-4000-8000-000000000001; SY=b0000000-0000-4000-8000-000000000002
pass=0; fail=0
ok()  { echo "PASS $1"; pass=$((pass+1)); }
bad() { echo "FAIL $1"; fail=$((fail+1)); }
owners() { $PSQL -tA -c "select count(*) from public.admin_roles where role='owner' and is_active"; }

reset() {
  $PSQL -c "delete from public.admin_roles; delete from auth.users where id in ('$X','$Y');" >/dev/null 2>&1 || {
    # the last-owner guard blocks deleting the last owner; clear it as the DB owner with the trigger disabled
    $PSQL -c "alter table public.admin_roles disable trigger admin_roles_protect_last_owner; delete from public.admin_roles;
              alter table public.admin_roles enable trigger admin_roles_protect_last_owner;
              delete from auth.users where id in ('$X','$Y');" >/dev/null; }
  $PSQL -c "insert into auth.users(id,email) values ('$X','x@test.expovidya.invalid'),('$Y','y@test.expovidya.invalid');
            insert into auth.sessions(id,user_id,aal) values ('$SX','$X','aal2'),('$SY','$Y','aal2');
            insert into auth.mfa_factors(user_id,factor_type,status) values ('$X','totp','verified'),('$Y','totp','verified');" >/dev/null
}
as_user() { # $1 user id, $2 session id
  echo "set local role authenticated; set local request.jwt.claims = '{\"sub\":\"$1\",\"role\":\"authenticated\",\"aal\":\"aal2\",\"session_id\":\"$2\"}';"
}
boot() { sed "s/REPLACE_WITH_ADMIN_EMAIL@example.com/$1/" "$DIR/manual/bootstrap_owner.sql"; }

# ---- 1. concurrent bootstrap ----
reset
{ echo "begin;"; boot x@test.expovidya.invalid; echo "select pg_sleep(3); commit;"; } | $PSQL >/tmp/ev_a.log 2>&1 &
sleep 1
{ echo "begin;"; boot y@test.expovidya.invalid; echo "commit;"; } | $PSQL >/tmp/ev_b.log 2>&1
wait
if [ "$(owners)" = "1" ] && grep -q "An Owner already exists" /tmp/ev_b.log; then ok "concurrent bootstrap: second run waited, then refused; exactly 1 owner"
else bad "concurrent bootstrap (owners=$(owners)): $(tail -1 /tmp/ev_b.log)"; fi

# ---- 2. two owners demote THEMSELVES at the same time ----
reset
$PSQL -c "insert into public.admin_roles(user_id,role) values ('$X','owner'),('$Y','owner');" >/dev/null
{ echo "begin;"; as_user $X $SX; echo "update public.admin_roles set role='viewer' where user_id='$X'; select pg_sleep(3); commit;"; } | $PSQL >/tmp/ev_a.log 2>&1 &
sleep 1
{ echo "begin;"; as_user $Y $SY; echo "update public.admin_roles set role='viewer' where user_id='$Y'; commit;"; } | $PSQL >/tmp/ev_b.log 2>&1
wait
if [ "$(owners)" = "1" ] && grep -q "last active owner" /tmp/ev_b.log; then ok "simultaneous self-demotion: second waited, then refused; 1 owner remains"
else bad "simultaneous self-demotion (owners=$(owners)): $(tail -1 /tmp/ev_b.log)"; fi

# ---- 3. two owners demote EACH OTHER at the same time ----
reset
$PSQL -c "insert into public.admin_roles(user_id,role) values ('$X','owner'),('$Y','owner');" >/dev/null
{ echo "begin;"; as_user $X $SX; echo "update public.admin_roles set role='viewer' where user_id='$Y'; select pg_sleep(3); commit;"; } | $PSQL >/tmp/ev_a.log 2>&1 &
sleep 1
{ echo "begin;"; as_user $Y $SY; echo "update public.admin_roles set role='viewer' where user_id='$X'; commit;"; } | $PSQL >/tmp/ev_b.log 2>&1
wait
n=$(owners)
if [ "$n" -ge 1 ]; then ok "simultaneous mutual demotion: $n owner(s) remain"
else bad "simultaneous mutual demotion left $n owners"; fi

# clean up test rows
reset >/dev/null 2>&1
$PSQL -c "alter table public.admin_roles disable trigger admin_roles_protect_last_owner; delete from public.admin_roles where user_id in ('$X','$Y');
          alter table public.admin_roles enable trigger admin_roles_protect_last_owner; delete from auth.users where id in ('$X','$Y');" >/dev/null
echo; echo "$pass/$((pass+fail)) concurrency checks passed"
[ "$fail" = 0 ]
