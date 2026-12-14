/**
 * Detection WebGL.
 *
 * Si le navigateur ne peut pas creer de contexte WebGL (appareil trop ancien,
 * acceleration materielle desactivee...), le site affiche une image fixe de
 * l'avatar a la place de la scene 3D. Jamais de photo.
 */
let cached: boolean | null = null;

export function hasWebGL(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cached = Boolean(gl);
    // Libere le contexte de test : le nombre de contextes WebGL est limite.
    const lose = (gl as WebGLRenderingContext | null)?.getExtension(
      "WEBGL_lose_context"
    );
    lose?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}

/** Image fixe de l'avatar, utilisee quand la 3D est indisponible. */
export const AVATAR_FALLBACK_SRC = "/images/avatar.webp";
export const AVATAR_FALLBACK_ALT =
  "Avatar 3D de Tidiane SY, personnage aux cheveux noirs vêtu d'un sweat gris";
