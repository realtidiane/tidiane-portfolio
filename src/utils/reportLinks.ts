/**
 * Liens de rapports : PDF heberge sur le site ou document Google.
 */

/** Le lien pointe-t-il vers Google Drive / Google Docs ? */
export const isGoogleLink = (url: string) =>
  /^https:\/\/(drive|docs)\.google\.com\//.test(url);

/**
 * Lien d'apercu integrable dans un <iframe> :
 *  - drive.google.com/file/d/ID/view   -> /file/d/ID/preview
 *  - drive.google.com/open?id=ID       -> /file/d/ID/preview
 *  - docs.google.com/document/d/ID/edit (ou /view) -> /document/d/ID/preview
 *    (idem pour presentation et spreadsheets)
 * Renvoie null si le lien n'est pas reconnu.
 */
export function toGooglePreview(url: string): string | null {
  if (!isGoogleLink(url)) return null;
  try {
    const u = new URL(url);
    const file = u.pathname.match(/^\/file\/d\/([^/]+)/);
    if (u.hostname === "drive.google.com" && file) {
      return `https://drive.google.com/file/d/${file[1]}/preview`;
    }
    const openId = u.searchParams.get("id");
    if (u.hostname === "drive.google.com" && openId) {
      return `https://drive.google.com/file/d/${openId}/preview`;
    }
    const doc = u.pathname.match(/^\/(document|presentation|spreadsheets)\/d\/([^/]+)/);
    if (u.hostname === "docs.google.com" && doc) {
      return `https://docs.google.com/${doc[1]}/d/${doc[2]}/preview`;
    }
  } catch {
    return null;
  }
  return null;
}

export const isPdf = (url: string) => /\.pdf($|[?#])/i.test(url);
