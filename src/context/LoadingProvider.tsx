import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Loading from "../components/Loading";
import { hasWebGL } from "../utils/webgl";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
  /** La 3D a echoue : on affiche l'image fixe de l'avatar. */
  avatarFailed: boolean;
  setAvatarFailed: (failed: boolean) => void;
}

/**
 * Duree maximale de l'ecran de chargement. Si l'avatar n'est pas pret a
 * temps (reseau tres lent), on revele quand meme le site : l'avatar
 * apparaitra des qu'il sera charge.
 */
const LOADING_MAX_MS = 10000;

export const LoadingContext = createContext<LoadingType | null>(null);

/**
 * L'ecran de chargement ne s'affiche qu'a la premiere visite de la session.
 * Revenir a l'accueil via "Back to Home" ne doit pas le rejouer : le site
 * est deja monte, on revele directement le hero.
 *
 * Le drapeau est pose au demarrage de l'application (App.tsx), quelle que
 * soit la route : sans cela, un visiteur qui arrive directement sur
 * /myworks ou /play verrait l'ecran de chargement au clic sur "Back to Home".
 */
let siteRevealed = false;

/** Le site est monte : l'ecran de chargement ne sera plus rejoue. */
export const markSiteRevealed = () => {
  siteRevealed = true;
};

/**
 * Lance la revelation du site. On attend que le hero soit monte pour que
 * les animations de texte aient leur cible, puis on joue initialFX.
 */
const revealSite = (attempt = 0) => {
  const heroMounted = document.querySelector(".landing-intro h1");
  if (!heroMounted && attempt < 40) {
    setTimeout(() => revealSite(attempt + 1), 50);
    return;
  }
  import("../components/utils/initialFX").then((module) => {
    if (module.initialFX) {
      module.initialFX();
    }
  });
};

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(() => {
    // Pas de 3D possible : rien a attendre, l'image fixe s'affiche tout de suite.
    if (!hasWebGL()) return false;
    // Pas d'ecran de chargement au retour sur l'accueil dans la meme session.
    return !siteRevealed;
  });
  const [loading, setLoadingRaw] = useState(0);
  // Une fois a 100 %, la progression ne redescend plus (le compteur simule
  // de la scene 3D peut continuer a tourner apres un echec ou le delai max).
  const setLoading = useCallback(
    (value: number) => setLoadingRaw((prev) => (prev >= 100 ? 100 : value)),
    []
  );
  const [avatarFailed, setAvatarFailed] = useState(() => !hasWebGL());

  const value = {
    isLoading,
    setIsLoading,
    setLoading,
    avatarFailed,
    setAvatarFailed,
  };

  // Echec de la 3D : on termine immediatement l'ecran de chargement.
  useEffect(() => {
    if (avatarFailed && isLoading) setLoading(100);
  }, [avatarFailed, isLoading, setLoading]);

  // Filet de securite : l'ecran de chargement ne bloque jamais le site.
  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => setLoading(100), LOADING_MAX_MS);
    return () => clearTimeout(timer);
  }, [isLoading, setLoading]);

  // Le scroll de la page est bloque tant que l'ecran de chargement est affiche.
  useEffect(() => {
    document.body.classList.toggle("is-loading", isLoading);
    if (!isLoading) {
      siteRevealed = true;
    }
    return () => {
      // Ne jamais laisser le body verrouille si l'on quitte la page
      // pendant l'ecran de chargement.
      document.body.classList.remove("is-loading");
    };
  }, [isLoading]);

  useEffect(() => {
    // Ecran de chargement saute (mobile ou retour vers l'accueil) :
    // on revele directement le site.
    if (!isLoading) {
      revealSite();
    }
  }, []);

  return (
    <LoadingContext.Provider value={value as LoadingType}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};
