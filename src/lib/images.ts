/**
 * Builds a Netlify Image CDN URL for an image in /public.
 * Use this for every content image so pages never ship full-resolution originals.
 */
export type CdnImageOptions = {
  width: number
  height?: number
  fit?: 'contain' | 'cover' | 'fill'
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center'
  format?: 'webp' | 'avif' | 'jpg' | 'png'
  quality?: number
}

export function cdnImage(
  src: string,
  {
    width,
    height,
    fit = 'cover',
    position = 'center',
    format = 'webp',
    quality = 80,
  }: CdnImageOptions,
) {
  const params = new URLSearchParams({
    url: src,
    w: String(width),
    fit,
    position,
    fm: format,
    q: String(quality),
  })
  if (height) params.set('h', String(height))
  return `/.netlify/images?${params.toString()}`
}
