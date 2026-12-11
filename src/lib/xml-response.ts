const escapes: Record<string, string> = {
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
};

export function escapeXml(value: string) {
  const valid = Array.from(value).filter((character) => {
    const point = character.codePointAt(0);
    return point === 0x9 || point === 0xa || point === 0xd
      || (point >= 0x20 && point <= 0xd7ff)
      || (point >= 0xe000 && point <= 0xfffd)
      || point >= 0x10000;
  }).join('');
  return valid.replace(/[&<>"']/g, (character) => escapes[character]);
}

export function xmlResponse(document: string, contentType = 'application/xml') {
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${document}\n`, {
    headers: { 'Content-Type': `${contentType}; charset=utf-8`, 'Cache-Control': 'no-cache' },
  });
}

export function xmlUnavailable(message: string) {
  return new Response(message, {
    status: 503,
    headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' },
  });
}
