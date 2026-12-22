(() => {
const { url, key } = window.CONFIG;
const sb = url && key ? supabase.createClient(url, key) : null;
const read = k => JSON.parse(localStorage.getItem(k) || 'null');
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const ok = ({ data, error }) => { if (error) throw error; return data; };
const boards = () => read('sen-boards') || [];
window.store = {
  demo: !sb,
  async user() {
    if (!sb) return read('sen-user');
    const u = (await sb.auth.getSession()).data.session?.user;
    return u && { name: u.user_metadata.full_name || u.user_metadata.name || u.email.split('@')[0] };
  },
  async login(email, password) {
    if (!sb) return write('sen-user', { name: email.split('@')[0] });
    ok(await sb.auth.signInWithPassword({ email, password }));
  },
  async signup(name, email, password) {
    if (!sb) return write('sen-user', { name });
    return ok(await sb.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: location.origin } }));
  },
  async oauth(provider) {
    if (!sb) throw new Error('Add your Supabase keys in config.js to use this.');
    ok(await sb.auth.signInWithOAuth({ provider, options: { redirectTo: location.origin } }));
  },
  async logout() { sb ? await sb.auth.signOut() : localStorage.removeItem('sen-user'); },
  async list() { return sb ? ok(await sb.from('boards').select('id,name,updated_at').order('updated_at', { ascending: false })) : boards(); },
  async create(name) {
    if (sb) return ok(await sb.from('boards').insert({ name }).select('id').single()).id;
    const b = { id: crypto.randomUUID(), name, updated_at: new Date().toISOString() };
    write('sen-boards', [b, ...boards()]); return b.id;
  },
  async get(id) {
    if (sb) return ok(await sb.from('boards').select('data').eq('id', id).single()).data;
    const b = boards().find(b => b.id === id); if (!b) throw new Error('Not found'); return b.data || {};
  },
  async put(id, data) {
    const updated_at = new Date().toISOString();
    if (sb) return ok(await sb.from('boards').update({ data, updated_at }).eq('id', id));
    write('sen-boards', boards().map(b => b.id === id ? { ...b, data, updated_at } : b));
  },
  async upload(dataUrl) {
    if (!sb) return dataUrl;
    const blob = await (await fetch(dataUrl)).blob();
    const uid = (await sb.auth.getSession()).data.session.user.id;
    const path = `${uid}/${crypto.randomUUID()}.${(blob.type.split('/')[1] || 'webp')}`;
    ok(await sb.storage.from('board-images').upload(path, blob, { contentType: blob.type, cacheControl: '31536000' }));
    return sb.storage.from('board-images').getPublicUrl(path).data.publicUrl;
  },
  async remove(id) {
    if (sb) return ok(await sb.from('boards').delete().eq('id', id));
    write('sen-boards', boards().filter(b => b.id !== id));
  }
};
})();