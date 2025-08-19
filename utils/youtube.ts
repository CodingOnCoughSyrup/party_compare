export function extractYouTubeId(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1);
    if (u.searchParams.get('v')) return u.searchParams.get('v') || undefined;
    // Fallback for /watch/ or /embed/
    const parts = u.pathname.split('/');
    const last = parts[parts.length - 1];
    if (last) return last;
  } catch {}
  return undefined;
}

export function thumbnailFromUrl(url?: string): string | undefined {
  const id = extractYouTubeId(url);
  if (!id) return undefined;
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
}
