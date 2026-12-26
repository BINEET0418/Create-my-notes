// Deploy only in the dedicated managed project. The gateway allows password
// recovery without a session, so every other action verifies a live Auth user.
const env = (key: string) => Deno.env.get(key) || '';
const url = env('SUPABASE_URL');
const platformKey = (name: string) => JSON.parse(env(name) || '{}')?.default || '';
const role: string = platformKey('SUPABASE_SECRET_KEYS') || env('SUPABASE_SERVICE_ROLE_KEY');
const anon: string = platformKey('SUPABASE_PUBLISHABLE_KEYS') || env('SUPABASE_ANON_KEY');
const origin = env('NOTES_ORIGIN') || 'https://bineet0418.github.io';
async function serverSetting(variable: string, rpc: string) {
  return env(variable) || await (await service('/rest/v1/rpc/'+rpc,'POST',{})).json();
}
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const headers = {
  'Access-Control-Allow-Origin':origin,
  'Access-Control-Allow-Headers':'authorization, apikey, content-type',
  'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Cache-Control':'no-store',
  'X-Content-Type-Options':'nosniff',
  'Vary':'Origin'
};
const json = (body: unknown, status = 200) => Response.json(body,{status,headers});
const deny = (status = 403) => json({error:'Request denied'},status);
const text = (s: string) => new TextEncoder().encode(s);
const random = (n: number) => crypto.getRandomValues(new Uint8Array(n));
const encode = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
const decode = (s: string) => Uint8Array.from(atob(s),c => c.charCodeAt(0));
const validName = (value: unknown): value is string => typeof value === 'string' &&
  /^[\p{L}\p{N}_.-]{1,40}$/u.test(value) && value === value.toLowerCase();
async function hash(value: string) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256',text(value)));
  return Array.from(bytes,n => n.toString(16).padStart(2,'0')).join('');
}
async function vaultKey() {
  const key = decode(await serverSetting('NOTES_WRAPPING_KEY','notes_vault_key'));
  if (key.length !== 32) throw Error('Invalid configuration');
  return crypto.subtle.importKey('raw',key,'AES-GCM',false,['encrypt','decrypt']);
}
function cipherParams(id: string,name: string,iv: Uint8Array<ArrayBuffer>) {
  return {name:'AES-GCM',iv,additionalData:text(JSON.stringify(['notebook-v1',id,name]))};
}
async function service(path: string,method = 'GET',data?: unknown) {
  const headers: Record<string,string> = {apikey:role,'Content-Type':'application/json'};
  if (!role.startsWith('sb_secret_')) headers.Authorization = 'Bearer '+role;
  const result = await fetch(url+path,{
    method,redirect:'error',headers,
    body:data === undefined ? undefined : JSON.stringify(data)
  });
  if (!result.ok) throw Error('Backend request failed');
  return result;
}
async function rows(path: string) {
  return (await service('/rest/v1/'+path)).json();
}
async function audit(action: string,actor_id: string,target_id?: string) {
  await service('/rest/v1/notes_admin_events','POST',{actor_id,target_id,action});
}
async function verifiedUser(req: Request) {
  const authorization = req.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return null;
  const res = await fetch(url+'/auth/v1/user',{headers:{apikey:anon,authorization},redirect:'error'});
  return res.ok ? res.json() : null;
}
const directory = (id: string) => 'notes_managed?owner_id=eq.'+id;
const notebook = (id: string) => 'my_notebooks?owner_id=eq.'+id;
async function contentKey(record: {owner_id: string,username: string,nonce: string,sealed_key: string}) {
  const args = cipherParams(record.owner_id,record.username,decode(record.nonce));
  return encode(new Uint8Array(await crypto.subtle.decrypt(args,await vaultKey(),decode(record.sealed_key))));
}

Deno.serve(async (req: Request) => {
  if (!origin || req.headers.get('Origin') !== origin) return deny();
  if (req.method === 'OPTIONS') return new Response(null,{status:204,headers});
  if (req.method !== 'POST' || !req.headers.get('content-type')?.startsWith('application/json')) return deny(400);
  if (!url || !role || !anon) return deny(503);
  try {
    if (Number(req.headers.get('Content-Length')) > 4096) return deny(400);
    const body = await req.json();
    const {action,name,target} = body;
    // Readiness never returns the admin ID, key material or account data.
    if (action === 'status') {
      const id = await serverSetting('NOTES_ADMIN_UUID','notes_owner_id');
      await vaultKey();
      return json({ready:uuid.test(id)});
    }
    const actor = action === 'redeem' ? null : await verifiedUser(req);
    if (action !== 'redeem' && (!actor || !uuid.test(actor.id))) return deny(401);
    const admin = await serverSetting('NOTES_ADMIN_UUID','notes_owner_id');
    if (!uuid.test(admin)) return deny(503);
    if (action === 'redeem') {
      // The high-entropy single-use ticket is the only credential on this route.
      const {code,credential} = body;
      if (!validName(name) || typeof code !== 'string' || !/^[\w-]{32}$/.test(code) ||
          typeof credential !== 'string' || !/^[A-Za-z0-9+/]{43}=$/.test(credential)) return deny();
      const spent = await service('/rest/v1/rpc/notes_spend_code','POST',
        {p_name:name,p_hash:await hash(code),p_admin:admin});
      const [match] = await spent.json();
      const id = match?.account_id;
      if (!uuid.test(id) || id === admin) return deny();
      await audit('redeem',id,id);
      await service('/auth/v1/admin/users/'+id,'PUT',{password:credential});
      await service('/rest/v1/'+directory(id),'PATCH',{reset_at:new Date().toISOString()});
      return json({ok:true});
    }


    if (action === 'mine') {
      const id = actor.id;
      if (id === admin || !validName(name) ||
          actor.email !== (await hash(name)).slice(0,48)+'@profiles.invalid') return deny();
      const [row] = await rows(directory(id));
      if (row) {
        if (row.username !== name) return deny();
        return json({key:await contentKey(row)});
      }
      // Never replace a pre-existing private notebook or enroll it implicitly.
      if (body.enroll !== true || (await rows(notebook(id)+'&select=owner_id')).length) return deny();
      const raw = random(32), iv = random(12);
      const sealed = await crypto.subtle.encrypt(cipherParams(id,name,iv),await vaultKey(),raw);
      await audit('enroll',id,id);
      await service('/rest/v1/notes_managed','POST',{
        owner_id:id,username:name,nonce:encode(iv),sealed_key:encode(new Uint8Array(sealed))
      });
      return json({key:encode(raw)});
    }

    // Neither request fields, email, user metadata nor first signup grants an admin role.
    if (actor.id !== admin) return deny();
    if (action === 'authorize') {
      await audit(action,admin);
      return json({ok:true});
    }
    if (action === 'list') {
      await audit(action,admin);
      const accounts = [];
      for (;;) {
        const page = await rows('notes_managed?select=owner_id,username,reset_at&order=username.asc&limit=200&offset='+accounts.length);
        if (!page.length) break;
        for (const r of page) accounts.push({uid:r.owner_id,name:r.username,managed:true,resetAt:r.reset_at});
      }
      return json({accounts});
    }
    if (typeof target !== 'string' || !uuid.test(target) || target === admin) return deny();
    const [record] = await rows(directory(target));
    if (!record) return deny();
    if (action === 'issue') {
      const code = encode(random(24)).replaceAll('+','-').replaceAll('/','_');
      await audit(action,admin,target);
      await service('/rest/v1/'+directory(target),'PATCH',{
        reset_hash:await hash(code),valid_until:new Date(Date.now()+900000).toISOString()
      });
      return json({code});
    }
    if (action === 'open') {
      await audit(action,admin,target);
      const [row] = await rows(notebook(target)+'&select=iv,ciphertext');
      return json({name:record.username,key:await contentKey(record),row:row || null});
    }
    if (action === 'file' && typeof body.file === 'string' && uuid.test(body.file)) {
      await audit(action,admin,target);
      const response = await service('/storage/v1/object/authenticated/my-notes-files/'+target+'/'+body.file);
      return new Response(response.body,{headers:{...headers,'Content-Type':'application/octet-stream'}});
    }
    return deny();
  } catch {
    // Never log tokens, credentials, notebook keys, contents or recovery codes.
    return deny(500);
  }
});
