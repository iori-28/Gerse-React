const YOUTUBE_HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtube-nocookie.com']

/** Returns null (no usable trailer), { embedUrl } for YouTube, or { linkUrl, host } for any other http(s) page. */
export function getTrailer(url) {
  let parsed
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  if (!['http:', 'https:'].includes(parsed.protocol)) return null

  if (YOUTUBE_HOSTS.includes(parsed.hostname)) {
    const id = parsed.searchParams.get('v') ?? parsed.pathname.split('/').pop()
    if (/^[\w-]{11}$/.test(id)) return { embedUrl: `https://www.youtube-nocookie.com/embed/${id}` }
  }
  return { linkUrl: parsed.href, host: parsed.hostname }
}
