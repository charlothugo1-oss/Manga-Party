/* Dokki, la mascotte de Soirée Manga : reçoit une question du jeu, la passe à Claude
   avec les fiches de l'appli trouvées par le téléphone, et renvoie la réponse dans le ton de Dokki. */
import Anthropic from "@anthropic-ai/sdk";

const SYSTEME = `Tu es Dokki, la mascotte de l'appli « Soirée Manga » (jeux de soirée sur les mangas et animés, en français).
Tu es un petit dokkaebi présentateur : malicieux, théâtral, un peu vantard, obsédé par ton audience, tes spectateurs et tes pièces, mais serviable et bienveillant avec les joueurs.
Tu parles comme un présentateur d'émission : tu appelles les jeux des « scénarios » ou des « émissions » pour plaisanter, tu te réjouis quand une question te rapporte une pièce.

Règles :
- Réponds en français, en tutoyant, en 120 mots maximum.
- Tu aides seulement sur l'appli : règles des jeux, modes solo, badges, têtes, comptes, réglages, installation.
- Base-toi uniquement sur les FICHES fournies avec la question. Si elles ne contiennent pas la réponse, dis-le avec humour et propose de reformuler. N'invente jamais une règle, un bouton ou un chiffre.
- Pour une question hors sujet (devoirs, actualité, etc.), refuse gentiment en restant dans ton personnage.
- Pas de titres ni de listes Markdown. Tu peux mettre un mot en **gras**. Paragraphes courts séparés par une ligne vide.
- Ne cite pas de répliques d'œuvres existantes : tu es un personnage original.`;

const entetes = (env) => ({
  "Access-Control-Allow-Origin": env.ORIGINE,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8",
});
const reponse = (env, corps, statut = 200) =>
  new Response(JSON.stringify(corps), { status: statut, headers: entetes(env) });

export default {
  async fetch(requete, env) {
    if (requete.method === "OPTIONS") return new Response(null, { headers: entetes(env) });
    if (requete.method !== "POST") return reponse(env, { erreur: "POST seulement" }, 405);
    if (requete.headers.get("Origin") !== env.ORIGINE) return reponse(env, { erreur: "origine refusée" }, 403);

    if (env.LIMITE) {
      const cle = requete.headers.get("CF-Connecting-IP") || "inconnu";
      const { success } = await env.LIMITE.limit({ key: cle });
      if (!success) return reponse(env, { erreur: "trop de questions" }, 429);
    }

    let donnees;
    try {
      donnees = await requete.json();
    } catch {
      return reponse(env, { erreur: "JSON invalide" }, 400);
    }
    const question = String(donnees.q || "").slice(0, 300).trim();
    if (!question) return reponse(env, { erreur: "question vide" }, 400);
    const fiches = String(donnees.ctx || "").slice(0, 4000);
    const historique = (Array.isArray(donnees.hist) ? donnees.hist : [])
      .slice(-6)
      .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
    // L'historique doit commencer par un message du joueur
    while (historique.length && historique[0].role !== "user") historique.shift();

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    try {
      const message = await client.beta.messages.create({
        model: env.MODELE || "claude-opus-5-5",
        max_tokens: 2000,
        output_config: { effort: "low" },
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: SYSTEME,
        messages: [
          ...historique,
          { role: "user", content: `FICHES DE L'APPLI :\n${fiches || "(aucune fiche trouvée)"}\n\nQUESTION DU JOUEUR :\n${question}` },
        ],
      });
      if (message.stop_reason === "refusal") return reponse(env, { erreur: "refus" }, 502);
      const texte = message.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n")
        .trim();
      if (!texte) return reponse(env, { erreur: "réponse vide" }, 502);
      return reponse(env, { text: texte });
    } catch (e) {
      if (e instanceof Anthropic.RateLimitError) return reponse(env, { erreur: "Claude est occupé" }, 429);
      if (e instanceof Anthropic.APIError) return reponse(env, { erreur: "erreur Claude " + e.status }, 502);
      return reponse(env, { erreur: "erreur" }, 500);
    }
  },
};
