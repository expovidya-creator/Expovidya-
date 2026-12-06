// ExpoVidya — end-to-end security test (DISPOSABLE PROJECT ONLY).
// Uses the real Supabase Auth (password + TOTP MFA), REST API and Storage API.
// Deployed only to the disposable test project; triggered from its database.
import { createClient, SupabaseClient } from "npm:@supabase/supabase-js@2";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
const SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const TEST_KEY = Deno.env.get("EV_TEST_KEY") ?? "1c7b8f8afaf9e03d6b5b7b101f23c2e6";
const opts = { auth: { persistSession: false, autoRefreshToken: false } };

type R = { n: number; name: string; passed: boolean; detail: string };
const results: R[] = [];
let N = 0;
function rec(name: string, passed: boolean, detail = "") {
  results.push({ n: ++N, name, passed, detail: String(detail).slice(0, 300) });
}
async function expectOk(name: string, f: () => Promise<{ error: any; data?: any }>, val?: (d: any) => boolean) {
  try { const { data, error } = await f(); rec(name, !error && (!val || val(data)), error ? error.message : JSON.stringify(data)?.slice(0, 200)); }
  catch (e) { rec(name, false, String(e)); }
}
async function expectFail(name: string, f: () => Promise<{ error: any; data?: any }>, emptyOk = false) {
  try {
    const { data, error } = await f();
    const empty = emptyOk && (!data || (Array.isArray(data) && data.length === 0));
    rec(name, !!error || empty, error ? "refused: " + error.message : "returned: " + JSON.stringify(data)?.slice(0, 200));
  } catch (e) { rec(name, true, "refused: " + String(e)); }
}

// ---- TOTP (RFC 6238) so the test can type the 6-digit code itself ----
function b32(s: string) {
  const a = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"; let bits = ""; const out: number[] = [];
  for (const c of s.replace(/=+$/, "").toUpperCase()) bits += a.indexOf(c).toString(2).padStart(5, "0");
  for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2));
  return new Uint8Array(out);
}
async function totp(secret: string) {
  const key = await crypto.subtle.importKey("raw", b32(secret), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const ctr = Math.floor(Date.now() / 30000); const buf = new ArrayBuffer(8);
  new DataView(buf).setUint32(4, ctr);
  const h = new Uint8Array(await crypto.subtle.sign("HMAC", key, buf));
  const o = h[19] & 15;
  const code = ((h[o] & 127) << 24 | h[o + 1] << 16 | h[o + 2] << 8 | h[o + 3]) % 1e6;
  return String(code).padStart(6, "0");
}

const admin = createClient(URL_, SERVICE, opts);
const anon = createClient(URL_, ANON, opts);
const run = crypto.randomUUID().slice(0, 8);

async function makeUser(tag: string) {
  const email = `e2e-${tag}-${run}@test.expovidya.invalid`;
  const password = crypto.randomUUID() + "Aa1!";
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { name: `E2E ${tag}` } });
  if (error) throw new Error(`createUser ${tag}: ${error.message}`);
  return { id: data.user!.id, email, password };
}
async function signIn(u: { email: string; password: string }) {
  const c = createClient(URL_, ANON, opts);
  const { error } = await c.auth.signInWithPassword({ email: u.email, password: u.password });
  if (error) throw new Error("signIn: " + error.message);
  return c;
}
async function enrollAndVerify(c: SupabaseClient) {
  const { data: en, error: e1 } = await c.auth.mfa.enroll({ factorType: "totp", friendlyName: "e2e-" + crypto.randomUUID().slice(0, 4) });
  if (e1) throw new Error("enroll: " + e1.message);
  const { data: ch, error: e2 } = await c.auth.mfa.challenge({ factorId: en.id });
  if (e2) throw new Error("challenge: " + e2.message);
  const { error: e3 } = await c.auth.mfa.verify({ factorId: en.id, challengeId: ch.id, code: await totp(en.totp.secret) });
  if (e3) throw new Error("verify: " + e3.message);
  return en;
}
async function aalOf(c: SupabaseClient) {
  const { data } = await c.auth.mfa.getAuthenticatorAssuranceLevel(); return data?.currentLevel;
}
async function tokenOf(c: SupabaseClient) { return (await c.auth.getSession()).data.session!.access_token; }
function withToken(token: string) {
  return createClient(URL_, ANON, { ...opts, global: { headers: { Authorization: `Bearer ${token}` } } });
}
const pdf = () => new Blob(["%PDF-1.4\n% ExpoVidya e2e test\n"], { type: "application/pdf" });
async function rawDownload(bucket: string, path: string, token?: string) {
  const r = await fetch(`${URL_}/storage/v1/object/authenticated/${bucket}/${path}`,
    { headers: { apikey: ANON, Authorization: `Bearer ${token ?? ANON}` } });
  await r.arrayBuffer(); return r.status;
}

async function main() {
  // ---------- accounts ----------
  const owner = await makeUser("owner"), editor = await makeUser("editor"), support = await makeUser("support"),
        viewer = await makeUser("viewer"), stA = await makeUser("studentA"), stB = await makeUser("studentB");
  // Bootstrap equivalent: the e2e owner is made owner with the service key (like the SQL editor).
  { const { error } = await admin.from("admin_roles").insert({ user_id: owner.id, role: "owner", note: "e2e" });
    rec("(setup) e2e owner created like bootstrap", !error, error?.message ?? ""); }

  // ---------- password-only (aal1) owner ----------
  const owner1 = await signIn(owner);
  rec("owner after password only is aal1", (await aalOf(owner1)) === "aal1", String(await aalOf(owner1)));
  await expectFail("AAL1 owner: list students refused", () => owner1.rpc("admin_list_students"));
  await expectFail("AAL1 owner: overview stats refused", () => owner1.rpc("admin_overview_stats"));
  await expectFail("AAL1 owner: add admin refused", () => owner1.from("admin_roles").insert({ user_id: editor.id, role: "editor" }));
  await expectOk("AAL1 owner: sees no logs", () => owner1.from("admin_activity_logs").select("id"), (d) => d.length === 0);
  await expectOk("my_admin_status shows mfa_ok=false", () => owner1.rpc("my_admin_status"), (d) => d[0]?.mfa_ok === false);

  // Forged token: change aal1 -> aal2 inside the token without Supabase's signature.
  const t1 = await tokenOf(owner1); const [h, p, s] = t1.split(".");
  const payload = JSON.parse(atob(p.replace(/-/g, "+").replace(/_/g, "/")));
  payload.aal = "aal2";
  const forged = `${h}.${btoa(JSON.stringify(payload)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_")}.${s}`;
  await expectFail("forged aal2 token rejected by Supabase", () => withToken(forged).rpc("admin_list_students"));

  // ---------- MFA (aal2) owner ----------
  const ownerFactor = await enrollAndVerify(owner1);
  rec("owner after 6-digit code is aal2", (await aalOf(owner1)) === "aal2", String(await aalOf(owner1)));
  const logsBefore = (await admin.from("admin_activity_logs").select("id", { count: "exact", head: true }).eq("action", "view_student_list")).count ?? 0;
  await expectOk("AAL2 owner: list students works (emails visible)", () => owner1.rpc("admin_list_students", { p_search: run }),
    (d) => d.length >= 2 && d.every((x: any) => x.email && !("encrypted_password" in x)));
  const logsAfter = (await admin.from("admin_activity_logs").select("id", { count: "exact", head: true }).eq("action", "view_student_list")).count ?? 0;
  rec("student list call wrote exactly 1 audit row", logsAfter === logsBefore + 1, `${logsBefore} -> ${logsAfter}`);
  await expectFail("API GET (read-only) of student list refused", async () => {
    const r = await fetch(`${URL_}/rest/v1/rpc/admin_list_students`, { headers: { apikey: ANON, Authorization: `Bearer ${await tokenOf(owner1)}` } });
    const body = await r.text(); return r.ok ? { data: body, error: null } : { data: null, error: { message: `${r.status} ${body.slice(0, 120)}` } };
  });
  await expectFail("owner cannot insert audit rows", () => owner1.from("admin_activity_logs").insert({ action: "fake" }));
  await expectFail("owner cannot delete audit rows", () => owner1.from("admin_activity_logs").delete().gt("id", 0).select(), true);
  for (const [u, role] of [[editor, "editor"], [support, "support"], [viewer, "viewer"]] as const)
    await expectOk(`owner adds ${role}`, () => owner1.from("admin_roles").insert({ user_id: u.id, role }));

  // ---------- other admins with MFA ----------
  const ed = await signIn(editor);
  await expectFail("AAL1 editor: cannot add subject", () => ed.from("subjects").insert({ slug: "x" + run, name_en: "X" }));
  await expectFail("AAL1 editor: cannot upload", () => ed.storage.from("content-free").upload(`e2e/${run}/a1.pdf`, pdf()));
  await enrollAndVerify(ed);
  const su = await signIn(support); const suFactor = await enrollAndVerify(su);
  const vi = await signIn(viewer); await enrollAndVerify(vi);
  for (const [c, r] of [[ed, "editor"], [su, "support"], [vi, "viewer"]] as const) {
    await expectFail(`${r}: list students refused`, () => c.rpc("admin_list_students"));
    await expectFail(`${r}: open student refused`, () => c.rpc("admin_get_student", { p_user_id: stA.id }));
    await expectOk(`${r}: aggregate stats allowed`, () => c.rpc("admin_overview_stats"), (d) => typeof d[0]?.total_students === "number");
    await expectOk(`${r}: no direct read of profiles`, () => c.from("profiles").select("id").neq("id", r === "editor" ? editor.id : r === "support" ? support.id : viewer.id), (d) => d.length === 0);
    await expectOk(`${r}: no direct read of progress`, () => c.from("user_data").select("key"), (d) => d.length === 0);
  }

  // ---------- students ----------
  const a = await signIn(stA), b = await signIn(stB);
  await expectOk("student A saves progress", () => a.from("user_data").upsert({ user_id: stA.id, key: "done", value: [1, 2] }));
  await expectOk("student B saves progress", () => b.from("user_data").upsert({ user_id: stB.id, key: "done", value: [3] }));
  await expectOk("student A sees only own progress", () => a.from("user_data").select("user_id"), (d) => d.length === 1 && d[0].user_id === stA.id);
  await expectOk("student A cannot see B's profile", () => a.from("profiles").select("id").eq("id", stB.id), (d) => d.length === 0);
  await expectFail("student cannot write B's progress", () => a.from("user_data").insert({ user_id: stB.id, key: "x", value: 1 }));
  await expectFail("student cannot call admin functions", () => a.rpc("admin_overview_stats"));
  await expectFail("student cannot make self admin", () => a.from("admin_roles").insert({ user_id: stA.id, role: "owner" }));
  await expectOk("owner opens student A incl. progress", () => owner1.rpc("admin_get_student", { p_user_id: stA.id }), (d) => JSON.stringify(d[0]?.progress?.done) === "[1,2]");

  // ---------- content + storage through the real Storage API ----------
  const subj = (await ed.from("subjects").select("id").eq("slug", "science").single()).data!;
  await ed.from("subjects").update({ status: "published" }).eq("id", subj.id);
  const ch = (await ed.from("chapters").insert({ subject_id: subj.id, title_en: "E2E Chapter", title_kn: "ಪರೀಕ್ಷಾ ಅಧ್ಯಾಯ", status: "published" }).select().single()).data!;
  rec("Kannada chapter title round-trip", ch?.title_kn === "ಪರೀಕ್ಷಾ ಅಧ್ಯಾಯ", ch?.title_kn);
  const freePath = `e2e/${run}/free.pdf`, premPath = `e2e/${run}/premium.pdf`;
  await expectOk("AAL2 editor uploads free file", () => ed.storage.from("content-free").upload(freePath, pdf()));
  await expectOk("AAL2 editor uploads premium file", () => ed.storage.from("content-premium").upload(premPath, pdf()));
  await expectFail("support cannot upload", () => su.storage.from("content-free").upload(`e2e/${run}/s.pdf`, pdf()));
  await expectFail("student cannot upload", () => a.storage.from("content-free").upload(`e2e/${run}/st.pdf`, pdf()));
  const mat = (await ed.from("study_materials").insert({ subject_id: subj.id, chapter_id: ch.id, material_type: "pdf_notes",
    title_en: "E2E free notes", status: "draft", file_bucket: "content-free", file_path: freePath }).select().single()).data!;
  rec("uploaded file is not in a public bucket", (await admin.storage.getBucket("content-free")).data?.public === false, "");
  rec("public URL of a DRAFT file does not work", (await fetch(anon.storage.from("content-free").getPublicUrl(freePath).data.publicUrl)).status >= 400, "");
  rec("DRAFT free file: visitor download refused", (await rawDownload("content-free", freePath)) >= 400, "");
  rec("DRAFT free file: student download refused", (await rawDownload("content-free", freePath, await tokenOf(a))) >= 400, "");
  rec("DRAFT free file: viewer download refused", (await rawDownload("content-free", freePath, await tokenOf(vi))) >= 400, "");
  await ed.from("study_materials").update({ status: "published" }).eq("id", mat.id);
  rec("PUBLISHED free file: visitor download works", (await rawDownload("content-free", freePath)) === 200, "");
  rec("PUBLISHED free file: student download works", (await rawDownload("content-free", freePath, await tokenOf(a))) === 200, "");
  rec("public URL still does not work (bucket private)", (await fetch(anon.storage.from("content-free").getPublicUrl(freePath).data.publicUrl)).status >= 400, "");
  const signed = await anon.storage.from("content-free").createSignedUrl(freePath, 60);
  rec("visitor can create a short signed link while published", !!signed.data?.signedUrl, signed.error?.message ?? "");
  await ed.from("study_materials").update({ status: "draft" }).eq("id", mat.id);
  rec("UNPUBLISHED: visitor download refused again", (await rawDownload("content-free", freePath)) >= 400, "");
  rec("UNPUBLISHED: new signed link refused", !!(await anon.storage.from("content-free").createSignedUrl(freePath, 60)).error, "");
  const lingering = signed.data?.signedUrl ? (await fetch(signed.data.signedUrl)).status : 0;
  rec(`(documented) signed link made BEFORE unpublishing still works until it expires: HTTP ${lingering}`, true, "see review section 1");
  await ed.from("study_materials").update({ status: "published" }).eq("id", mat.id);
  await ed.from("chapters").update({ status: "draft" }).eq("id", ch.id);
  rec("chapter unpublished: its file is refused", (await rawDownload("content-free", freePath)) >= 400, "");
  await ed.from("chapters").update({ status: "published" }).eq("id", ch.id);
  rec("premium file: visitor refused", (await rawDownload("content-premium", premPath)) >= 400, "");
  rec("premium file: student refused", (await rawDownload("content-premium", premPath, await tokenOf(a))) >= 400, "");
  await owner1.from("user_subscriptions").insert({ user_id: stA.id, source: "manual_admin", status: "active",
    expires_at: new Date(Date.now() + 86400e3).toISOString(), note: "e2e" });
  rec("premium file: Premium student still refused directly (needs future 5-min link)", (await rawDownload("content-premium", premPath, await tokenOf(a))) >= 400, "");
  rec("premium file: viewer refused", (await rawDownload("content-premium", premPath, await tokenOf(vi))) >= 400, "");
  await expectFail("premium file: Premium student cannot create a signed link", () => a.storage.from("content-premium").createSignedUrl(premPath, 60));
  await expectFail("premium file: visitor cannot create a signed link", () => anon.storage.from("content-premium").createSignedUrl(premPath, 60));
  await expectOk("premium bucket listing: Premium student sees nothing", () => a.storage.from("content-premium").list(`e2e/${run}`), (d) => (d ?? []).length === 0);
  rec("premium file: public URL with guessed path refused", (await fetch(anon.storage.from("content-premium").getPublicUrl(premPath).data.publicUrl)).status >= 400, "");
  rec("premium file: guessed path with student token refused", (await rawDownload("content-premium", premPath, await tokenOf(b))) >= 400, "");
  await expectOk("student cannot flip a premium row to free (0 rows)", () => a.from("study_materials").update({ is_premium: false }).eq("is_premium", true).select(), (d) => (d ?? []).length === 0);
  await expectFail("student cannot point a row at the premium file", () => a.from("study_materials").insert({ subject_id: subj.id, material_type: "pdf_notes", title_en: "x", status: "published", file_bucket: "content-free", file_path: premPath }));
  await expectOk("viewer sees no draft or premium content", () => vi.from("study_materials").select("id").or("status.eq.draft,is_premium.eq.true"), (d) => d.length === 0);
  await expectOk("viewer sees no draft subjects", () => vi.from("subjects").select("id").eq("status", "draft"), (d) => d.length === 0);
  await expectFail("viewer cannot upload", () => vi.storage.from("content-free").upload(`e2e/${run}/v.pdf`, pdf()));
  rec("premium file: editor can preview", (await rawDownload("content-premium", premPath, await tokenOf(ed))) === 200, "");
  await expectFail("owner cannot fake a Razorpay payment", () => owner1.from("user_subscriptions").insert({ user_id: stB.id, source: "razorpay",
    status: "active", expires_at: new Date(Date.now() + 86400e3).toISOString(), provider_ref: "pay_fake" }));

  // ---------- doubts ----------
  await expectOk("student A asks a doubt", () => a.from("student_doubts").insert({ question: "E2E: what is a redox reaction?" }));
  await expectOk("student B cannot see A's doubt", () => b.from("student_doubts").select("id"), (d) => d.length === 0);
  await expectOk("support: no direct doubts table access", () => su.from("student_doubts").select("id"), (d) => d.length === 0);
  const list = await su.rpc("admin_list_doubts", { p_status: "pending" });
  const mine = (list.data ?? []).find((d: any) => d.question?.startsWith("E2E"));
  rec("support sees doubt with name, no email", !!mine && mine.student_name === "E2E studentA" && !("email" in mine), JSON.stringify(mine)?.slice(0, 150));
  await expectFail("viewer cannot list doubts", () => vi.rpc("admin_list_doubts"));
  await expectOk("support answers", () => su.rpc("admin_answer_doubt", { p_doubt_id: mine?.id, p_answer: "Oxidation and reduction together." }));
  await expectOk("student A sees answer", () => a.from("doubt_answers").select("answer"), (d) => d[0]?.answer === "Oxidation and reduction together.");
  await expectOk("student B sees no answer", () => b.from("doubt_answers").select("answer"), (d) => d.length === 0);

  // ---------- ID manipulation through the real API: student A uses student B's IDs ----------
  await expectOk("student B asks own doubt", () => b.from("student_doubts").insert({ question: "E2E: B private question" }));
  const bDoubt = (await admin.from("student_doubts").select("id").eq("student_id", stB.id).limit(1).single()).data!;
  await expectOk("ID trick (API): A reads B's doubt by id", () => a.from("student_doubts").select("id").eq("id", bDoubt.id), (d) => d.length === 0);
  await expectOk("ID trick (API): A reads answers by B's doubt id", () => a.from("doubt_answers").select("id").eq("doubt_id", bDoubt.id), (d) => d.length === 0);
  await expectFail("ID trick (API): A opens B's doubt via admin_get_doubt", () => a.rpc("admin_get_doubt", { p_doubt_id: bDoubt.id }));
  await expectOk("ID trick (API): A renames B's profile (0 rows)", () => a.from("profiles").update({ name: "hacked" }).eq("id", stB.id).select(), (d) => (d ?? []).length === 0);
  await expectOk("ID trick (API): A overwrites B's progress (0 rows)", () => a.from("user_data").update({ value: [9] }).eq("user_id", stB.id).select(), (d) => (d ?? []).length === 0);
  await expectOk("ID trick (API): A deletes B's progress (0 rows)", () => a.from("user_data").delete().eq("user_id", stB.id).select(), (d) => (d ?? []).length === 0);
  await expectFail("ID trick (API): A upserts progress with B's id", () => a.from("user_data").upsert({ user_id: stB.id, key: "done", value: [9] }));
  await expectOk("ID trick (API): B reads A's subscription by A's id", () => b.from("user_subscriptions").select("id").eq("user_id", stA.id), (d) => d.length === 0);
  await expectFail("ID trick (API): A asks Storage for B's file paths it guesses", async () => {
    const st = await rawDownload("content-premium", premPath, await tokenOf(a)); return st >= 400 ? { error: { message: String(st) } } : { error: null, data: st };
  });
  { const chk = await admin.from("user_data").select("value").eq("user_id", stB.id).eq("key", "done").single();
    rec("B's progress unchanged after A's attempts", JSON.stringify(chk.data?.value) === "[3]", JSON.stringify(chk.data)); }
  { const chk = await admin.from("profiles").select("name").eq("id", stB.id).single();
    rec("B's profile unchanged after A's attempts", chk.data?.name === "E2E studentB", JSON.stringify(chk.data)); }

  // ---------- MFA removed / signed out / expired ----------
  await expectOk("support removes own authenticator", () => su.auth.mfa.unenroll({ factorId: suFactor.id }));
  await expectFail("support with authenticator removed: refused at once (same token)", () => su.rpc("admin_list_doubts"));
  const viToken = await tokenOf(vi);
  await vi.auth.signOut({ scope: "global" });
  await expectFail("viewer after sign-out: old token refused", () => withToken(viToken).rpc("admin_overview_stats"));
  await expectFail("garbage/expired token refused by Supabase", () => withToken(h + "." + p + ".invalidsig").rpc("admin_overview_stats"));
  await expectOk("owner removes own authenticator", () => owner1.auth.mfa.unenroll({ factorId: ownerFactor.id }));
  await expectFail("owner with authenticator removed: refused", () => owner1.rpc("admin_list_students"));
  const ownerAgain = await signIn(owner);
  await expectFail("owner signing in again with password only: refused", () => ownerAgain.rpc("admin_list_students"));

  // ---------- clean up storage objects via the API ----------
  await ed.storage.from("content-free").remove([freePath]);
  await ed.storage.from("content-premium").remove([premPath]);
}

Deno.serve(async (req) => {
  if (req.headers.get("x-ev-test-key") !== TEST_KEY) return new Response("forbidden", { status: 403 });
  try { await main(); } catch (e) { rec("UNEXPECTED ERROR (test stopped)", false, String(e)); }
  await admin.from("_ev_e2e_results").delete().gte("n", 0);
  await admin.from("_ev_e2e_results").insert(results);
  const passed = results.filter((r) => r.passed).length;
  return new Response(JSON.stringify({ passed, total: results.length }), { headers: { "Content-Type": "application/json" } });
});
