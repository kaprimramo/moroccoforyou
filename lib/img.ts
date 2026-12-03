/** Responsive srcset for Pexels CDN images (`images.pexels.com/...&w=1600`).
 * Pexels resizes on the fly from the `w` query parameter, so a card that is
 * 400 px wide no longer downloads the 1600 px version. Returns undefined for
 * any other host, so callers can pass it straight to `srcSet`. */
export function pexelsSrcSet(url: string, widths: number[] = [480, 800, 1200, 1600]): string | undefined {
  if (!/^https:\/\/images\.pexels\.com\//.test(url)) return undefined;
  return widths
    .map((w) => {
      const u = /([?&])w=\d+/.test(url) ? url.replace(/([?&])w=\d+/, `$1w=${w}`) : `${url}${url.includes('?') ? '&' : '?'}w=${w}`;
      return `${u} ${w}w`;
    })
    .join(', ');
}
