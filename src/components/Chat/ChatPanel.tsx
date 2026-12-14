import { FormEvent, useEffect, useRef, useState } from "react";
import { sendChat, type ChatTurn } from "../../services/chat";
import { renderMarkdown } from "../../utils/markdown";

const WELCOME: ChatTurn = {
  role: "assistant",
  content:
    "Bonjour, je suis Tidiane 👋 Pose-moi une question sur mon parcours, mes projets ou les outils que j'utilise.",
};

const MAX_CHARS = 1000;

interface Props {
  open: boolean;
  onClose: () => void;
}

const ChatPanel = ({ open, onClose }: Props) => {
  const [messages, setMessages] = useState<ChatTurn[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus sur le champ a l'ouverture.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Suit le dernier message.
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isTyping]);

  const send = async (event?: FormEvent) => {
    event?.preventDefault();
    const text = input.trim();
    if (!text || isTyping) return;

    const next: ChatTurn[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setIsTyping(true);

    try {
      // Le message d'accueil n'est pas envoye au modele.
      const reply = await sendChat(next.slice(1));
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      const content =
        error instanceof Error ? error.message : "Une erreur est survenue.";
      setMessages((prev) => [...prev, { role: "assistant", content }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <div className="chat-header">
        <span className="chat-title">Discuter avec Tidiane</span>
        <button
          type="button"
          className="chat-close"
          onClick={onClose}
          aria-label="Fermer le chat"
          data-cursor="disable"
        >
          ✕
        </button>
      </div>
      <div
        className="chat-messages"
        ref={listRef}
        aria-live="polite"
        data-lenis-prevent
      >
        {messages.map((msg, index) => (
          <div key={index} className={`chat-message ${msg.role}`}>
            <span className="visually-hidden">
              {msg.role === "user" ? "Vous : " : "Tidiane : "}
            </span>
            <div
              className="message-content"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
            />
          </div>
        ))}
        {isTyping && (
          <div className="chat-message assistant" aria-label="Tidiane écrit…">
            <div className="message-content typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
      </div>
      <form className="chat-input-area" onSubmit={send}>
        <label htmlFor="chat-input" className="visually-hidden">
          Votre message
        </label>
        <input
          id="chat-input"
          ref={inputRef}
          type="text"
          className="chat-input"
          placeholder="Écris ton message…"
          value={input}
          maxLength={MAX_CHARS}
          onChange={(e) => setInput(e.target.value)}
          autoComplete="off"
          data-cursor="disable"
        />
        <button
          type="submit"
          className="chat-send-btn"
          aria-label="Envoyer"
          disabled={isTyping || !input.trim()}
          data-cursor="disable"
        >
          ➤
        </button>
      </form>
      <p className="chat-disclaimer">
        Réponses générées par une IA à partir de mon parcours : elles peuvent
        contenir des erreurs.
      </p>
    </>
  );
};

export default ChatPanel;
