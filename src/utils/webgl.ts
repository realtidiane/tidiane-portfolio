/**
 * Detection WebGL.
 *
 * Si le navigateur ne peut pas creer de contexte WebGL (appareil trop ancien,
 * acceleration materielle desactivee...), le site affiche une image fixe de
 * l'avatar a la place de la scene 3D. Jamais de photo.
 */
/**
 * Test volontairement leger : creer un contexte WebGL juste pour verifier
 * coute cher sur un telephone d'entree de gamme. Si l'API existe mais que la
 * creation du rendu echoue, la scene 3D bascule elle-meme sur l'image fixe.
 */
export function hasWebGL(): boolean {
  return (
    typeof window !== "undefined" &&
    ("WebGL2RenderingContext" in window || "WebGLRenderingContext" in window)
  );
}

/** Image fixe de l'avatar, utilisee quand la 3D est indisponible. */
export const AVATAR_FALLBACK_SRC = "/images/avatar.webp";
export const AVATAR_FALLBACK_ALT =
  "Avatar 3D de Tidiane SY, personnage aux cheveux noirs vêtu d'un sweat gris";
