/**
 * Client du chat : envoie la conversation a la fonction serveur /api/chat.
 *
 * Aucune cle API dans le navigateur : la cle Gemini et le prompt systeme
 * restent cote serveur (api/chat.js, variables d'environnement Vercel).
 */

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const ERROR_MESSAGES: Record<string, string> = {
  RATE_LIMITED:
    "Tu m'envoies beaucoup de messages d'un coup. Attends une minute et réessaie.",
  QUOTA_EXHAUSTED:
    "Le quota gratuit du chat est épuisé pour aujourd'hui. Reviens plus tard, ou écris-moi par e-mail.",
  UPSTREAM_BUSY:
    "Le service d'IA est très demandé en ce moment. Réessaie dans une minute.",
  NOT_CONFIGURED:
    "Le chat n'est pas encore configuré sur ce site. Tu peux m'écrire par e-mail en attendant.",
  INVALID_MESSAGES: "Message trop long. Essaie une question plus courte.",
};

const DEFAULT_ERROR =
  "Je n'arrive pas à répondre pour le moment. Réessaie dans un instant.";

export async function sendChat(turns: ChatTurn[]): Promise<string> {
  let res: Response;
  try {
    res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: turns }),
    });
  } catch {
    throw new Error(DEFAULT_ERROR);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.text) {
    throw new Error(ERROR_MESSAGES[data?.error] || DEFAULT_ERROR);
  }
  return data.text as string;
}
