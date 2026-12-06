// Share links: the project (circuit and code, no hex) is compressed into the URL fragment.
// Nothing is uploaded; the fragment never leaves the browser.
const b64 = {
  enc: (u8) => { let s = ''; for (const b of u8) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  dec: (t) => { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(s, (c) => c.charCodeAt(0)); },
};
async function pipe(u8, stream) {
  const w = stream.writable.getWriter(); w.write(u8).catch(() => {}); w.close().catch(() => {});
  return new Uint8Array(await new Response(stream.readable).arrayBuffer());
}
export const MAX_LINK = 60000;

export function pack(project) {
  return {
    n: project.name, c: project.code, e: project.exampleId || undefined,
    p: project.parts.map((p) => [p.id, p.type, p.x, p.y, p.rot || 0, p.props || {}]),
    w: project.wires.map((w) => [w.a, w.b, w.color]),
  };
}
export function unpack(o) {
  if (!o || !Array.isArray(o.p) || !Array.isArray(o.w) || typeof o.c !== 'string') throw new Error('This share link is not a Tinkerbench project.');
  return {
    name: String(o.n || 'Shared project'), code: o.c, exampleId: o.e || null, engine: 'sketch',
    parts: o.p.map(([id, type, x, y, rot, props]) => ({ id, type, x, y, rot, props })),
    wires: o.w.map(([a, b, color], i) => ({ id: 'w' + (i + 1), a, b, color })),
  };
}
export async function encodeShare(project) {
  const bytes = new TextEncoder().encode(JSON.stringify(pack(project)));
  if (typeof CompressionStream === 'undefined') return 'r.' + b64.enc(bytes);
  return 'z.' + b64.enc(await pipe(bytes, new CompressionStream('deflate-raw')));
}
export async function decodeShare(text) {
  const [kind, data] = [text.slice(0, 2), text.slice(2)];
  let bytes;
  try {
    bytes = b64.dec(data);
    if (kind === 'z.') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
    else if (kind !== 'r.') throw new Error('bad kind');
    return unpack(JSON.parse(new TextDecoder().decode(bytes)));
  } catch (e) {
    if (/not a Tinkerbench/.test(e.message)) throw e;
    throw new Error('This share link is damaged or cut off.');
  }
}
