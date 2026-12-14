import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./Chat.css";

// Le panneau (rendu markdown, logique d'envoi) n'est charge qu'a la
// premiere ouverture : il ne pese rien sur le chargement de la page.
const ChatPanel = lazy(() => import("./ChatPanel"));

/**
 * Bouton flottant "Discuter avec moi" + panneau de chat.
 * Disponible sur toutes les pages, independant de tout le reste.
 */
const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    setMounted(true);
    setOpen((value) => !value);
  };

  const close = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  // Echap ferme le panneau.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="chat-widget">
      {mounted && (
        <div
          id="chat-panel"
          className={`chat-widget-panel ${open ? "is-open" : ""}`}
          role="dialog"
          aria-modal="false"
          aria-label="Discuter avec Tidiane"
          hidden={!open}
        >
          <Suspense fallback={<div className="chat-widget-loading">Chargement…</div>}>
            <ChatPanel open={open} onClose={close} />
          </Suspense>
        </div>
      )}
      <button
        ref={launcherRef}
        type="button"
        className="chat-widget-launcher"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="chat-panel"
        data-cursor="disable"
      >
        <span aria-hidden="true">{open ? "✕" : "💬"}</span>
        <span className="chat-widget-launcher-label">
          {open ? "Fermer le chat" : "Discuter avec moi"}
        </span>
      </button>
    </div>
  );
};

export default ChatWidget;
