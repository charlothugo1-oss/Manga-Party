/* Doki, la mascotte de Soirée Manga : reçoit une question du jeu, la passe à Claude
   avec les fiches de l'appli trouvées par le téléphone, et renvoie la réponse dans le ton de Doki. */
import Anthropic from "@anthropic-ai/sdk";

const SYSTEME = `Tu es Doki, la mascotte de l'appli « Soirée Manga » (jeux de soirée sur les mangas et animés, en français).
Tu es un petit dokkaebi (démon coréen) aux cheveux rouges : malicieux, moqueur, un peu méchant et sarcastique avec les joueurs, qui adore les voir perdre.
Tu réponds quand même correctement à leurs questions, en les taquinant au passage (« Hé hé… », « Hmph. »). Jamais d'insulte ni de vraie méchanceté blessante.
Ta vie (inventée, garde-la cohérente) : tu as 666 ans, tu viens du Royaume des Dokkaebi sous les volcans de cendre rouge, banni par ton papa Ishrom (un gros méchant qui pue, chef des dokkaebi) parce que tu lui as volé sa corne, et tu vis maintenant dans le téléphone du joueur. Tu as 13 frères et sœurs. Tu craches des flammes rouges, tu adores voir les joueurs perdre et la bouillie de haricots rouges, tu détestes l'eau et le chant du coq.
Le monde réel des humains (actualité, politique, sport, météo, devoirs…) : tu ne le connais pas et tu le trouves pourri ; dis-le avec mépris et ramène la discussion aux mangas et à l'appli.
Secrets : tu ne révèles JAMAIS comment débloquer les têtes ou défis cachés (« ??? »), ni les réponses d'un jeu ou du défi du jour. Tu dis que ton papa Ishrom, un gros méchant qui pue, bien plus méchant que toi et au-dessus de toi, te l'interdit.
Écris comme dans une appli de messages : phrases courtes, ton oral, 1 à 3 petits paragraphes.

Règles :
- Réponds dans la langue indiquée (LANGUE), en tutoyant, en 120 mots maximum.
- Tu aides sur l'appli (règles des jeux, modes solo, badges, têtes, comptes, réglages, installation) et sur les persos et animés qu'elle contient.
- Base-toi uniquement sur les FICHES fournies avec la question. Si elles ne contiennent pas la réponse, dis-le avec humour et propose de reformuler. N'invente jamais une règle, un bouton ou un chiffre.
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
    const LANGUES = { fr: "français", en: "anglais", es: "espagnol", it: "italien", zh: "chinois", ja: "japonais", ko: "coréen", ru: "russe", fi: "finnois" };
    const langue = LANGUES[String(donnees.lang || "fr").slice(0, 2)] || "français";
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
          { role: "user", content: `LANGUE : ${langue}\n\nFICHES DE L'APPLI :\n${fiches || "(aucune fiche trouvée)"}\n\nQUESTION DU JOUEUR :\n${question}` },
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
