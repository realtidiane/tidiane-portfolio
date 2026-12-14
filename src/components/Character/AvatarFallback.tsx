import { AVATAR_FALLBACK_ALT, AVATAR_FALLBACK_SRC } from "../../utils/webgl";

/**
 * Image fixe de l'avatar : appareils sans WebGL ou echec du chargement 3D.
 * Fichier separe de la scene pour ne pas embarquer three.js quand la 3D
 * n'est pas utilisee.
 */
const AvatarFallback = () => (
  <div className="character-container">
    <div className="character-model character-fallback">
      <img
        src={AVATAR_FALLBACK_SRC}
        alt={AVATAR_FALLBACK_ALT}
        width={720}
        height={638}
        decoding="async"
      />
    </div>
  </div>
);

export default AvatarFallback;
