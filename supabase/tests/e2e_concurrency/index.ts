// ExpoVidya — Owner concurrency test on a DISPOSABLE Supabase project.
// Opens TWO real database connections at the same time (using the project's
// own SUPABASE_DB_URL, available only inside its Edge Functions) and runs:
//   C1  two bootstrap runs at the same moment          -> exactly 1 owner
//   C2  two owners demote themselves at the same moment -> 1 owner remains
//   C3  two owners demote each other at the same moment -> >= 1 owner remains
//   Control: the same C2/C3 with the lock temporarily removed (expected to
//   reach 0 owners, proving the lock is what protects), then the real
//   migration is restored and C2 is run again.
// It deletes all admin_roles rows of the disposable project. NEVER deploy this
// to a real project.
import postgres from "npm:postgres@3.4.4";

const DB = Deno.env.get("SUPABASE_DB_URL")!;
const KEY = "1c7b8f8afaf9e03d6b5b7b101f23c2e6";
const X = "a0000000-0000-4000-8000-000000000001", Y = "a0000000-0000-4000-8000-000000000002";
const SX = "b0000000-0000-4000-8000-000000000001", SY = "b0000000-0000-4000-8000-000000000002";
const conn = () => postgres(DB, { max: 1, prepare: false, idle_timeout: 5 });
const results: { n: number; name: string; passed: boolean; detail: string }[] = [];
const rec = (name: string, passed: boolean, detail = "") => results.push({ n: results.length + 1, name, passed, detail: detail.slice(0, 300) });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const claims = (u: string, s: string) => JSON.stringify({ sub: u, role: "authenticated", aal: "aal2", session_id: s });

async function owners(db: any) {
  const [r] = await db`select count(*)::int c from public.admin_roles where role='owner' and is_active`; return r.c as number;
}
async function reset(db: any, makeOwners: boolean) {
  await db.unsafe(`
    alter table public.admin_roles disable trigger admin_roles_protect_last_owner;
    delete from public.admin_roles;
    alter table public.admin_roles enable trigger admin_roles_protect_last_owner;
    delete from auth.users where id in ('${X}','${Y}');
    insert into auth.users (instance_id,id,aud,role,email,created_at,updated_at) values
      ('00000000-0000-0000-0000-000000000000','${X}','authenticated','authenticated','x@test.expovidya.invalid',now(),now()),
      ('00000000-0000-0000-0000-000000000000','${Y}','authenticated','authenticated','y@test.expovidya.invalid',now(),now());
    insert into auth.sessions (id,user_id,aal,created_at,updated_at) values ('${SX}','${X}','aal2',now(),now()),('${SY}','${Y}','aal2',now(),now());
    insert into auth.mfa_factors (id,user_id,friendly_name,factor_type,status,created_at,updated_at) values
      (gen_random_uuid(),'${X}','cx','totp','verified',now(),now()),(gen_random_uuid(),'${Y}','cy','totp','verified',now(),now());`);
  if (makeOwners) await db.unsafe(`insert into public.admin_roles(user_id,role) values ('${X}','owner'),('${Y}','owner');`);
}
// Runs `first` (holds its transaction open 3 s) and, 1 s later, `second`, on two connections.
async function race(first: string, second: string) {
  const a = conn(), b = conn(); let errA = "", errB = "";
  const pa = a.begin(async (tx: any) => { await tx.unsafe(first); await tx`select pg_sleep(3)`; }).catch((e: any) => { errA = String(e.message ?? e); });
  await sleep(1000);
  const pb = b.begin(async (tx: any) => { await tx.unsafe(second); }).catch((e: any) => { errB = String(e.message ?? e); });
  await Promise.all([pa, pb]); await a.end(); await b.end();
  return { errA, errB };
}
const asUser = (u: string, s: string, stmt: string) =>
  `set local role authenticated; set local request.jwt.claims = '${claims(u, s)}'; ${stmt}`;

async function scenarios(db: any, label: string, expectProtected: boolean) {
  // C2: self-demotion
  await reset(db, true);
  const c2 = await race(asUser(X, SX, `update public.admin_roles set role='viewer' where user_id='${X}'`),
                        asUser(Y, SY, `update public.admin_roles set role='viewer' where user_id='${Y}'`));
  const n2 = await owners(db);
  rec(`${label} C2 simultaneous self-demotion -> owners=${n2}`, expectProtected ? (n2 === 1 && /last active owner/.test(c2.errB)) : n2 === 0,
      `A:${c2.errA || "ok"} | B:${c2.errB || "ok"}`);
  // C3: mutual demotion
  await reset(db, true);
  const c3 = await race(asUser(X, SX, `update public.admin_roles set role='viewer' where user_id='${Y}'`),
                        asUser(Y, SY, `update public.admin_roles set role='viewer' where user_id='${X}'`));
  const n3 = await owners(db);
  rec(`${label} C3 simultaneous mutual demotion -> owners=${n3}`, expectProtected ? n3 >= 1 : n3 === 0, `A:${c3.errA || "ok"} | B:${c3.errB || "ok"}`);
}

async function main() {
  const db = conn();
  try {
    const [{ body: boot }] = await db`select body from public._ev_sql where name='manual/bootstrap_owner.sql'`;
    const [{ body: mig1 }] = await db`select body from public._ev_sql where name='migrations/20261206120000_admin_foundation.sql'`;
    // C1: concurrent bootstrap (exact bootstrap_owner.sql text from the branch)
    await reset(db, false);
    const c1 = await race(boot.replace("REPLACE_WITH_ADMIN_EMAIL@example.com", "x@test.expovidya.invalid"),
                          boot.replace("REPLACE_WITH_ADMIN_EMAIL@example.com", "y@test.expovidya.invalid"));
    const n1 = await owners(db);
    rec(`C1 simultaneous bootstrap -> owners=${n1}`, n1 === 1 && /Owner already exists/.test(c1.errB), `A:${c1.errA || "ok"} | B:${c1.errB || "ok"}`);
    // Real migration (with lock)
    await scenarios(db, "WITH LOCK", true);
    // Control: same function without the lock line
    const m = mig1.match(/create or replace function private\.protect_last_owner\(\)[\s\S]*?end \$\$;/)![0];
    await db.unsafe(m.replace("perform pg_advisory_xact_lock(hashtext('expovidya:owner-guard'));", ""));
    await scenarios(db, "CONTROL (lock removed)", false);
    // Restore the real migration and confirm protection is back
    await db.unsafe(mig1);
    const [{ src }] = await db`select prosrc src from pg_proc where proname='protect_last_owner'`;
    rec("real migration restored (lock present)", /pg_advisory_xact_lock/.test(src), "");
    await scenarios(db, "AFTER RESTORE", true);
  } catch (e) {
    rec("UNEXPECTED ERROR", false, String((e as any).message ?? e));
  } finally {
    await reset(db, false).catch(() => {});
    await db.unsafe(`delete from auth.users where id in ('${X}','${Y}')`).catch(() => {});
    await db.unsafe(`create table if not exists public._ev_conc_results (n int primary key, name text, passed boolean, detail text);
                     alter table public._ev_conc_results enable row level security; truncate public._ev_conc_results;`);
    for (const r of results) await db`insert into public._ev_conc_results ${db(r)}`;
    await db.end();
  }
}

Deno.serve(async (req) => {
  if (req.headers.get("x-ev-test-key") !== KEY) return new Response("forbidden", { status: 403 });
  await main();
  return new Response(JSON.stringify({ passed: results.filter((r) => r.passed).length, total: results.length, results }),
    { headers: { "Content-Type": "application/json" } });
});
