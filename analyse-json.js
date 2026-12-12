// 1. La liste des messages de clients
const messages = [
  "Super produit, livré en 2 jours, je recommande !",
  "Mon colis est arrivé cassé, je suis très déçu.",
  "Est-ce que vous livrez en Belgique ?",
  "Ça fait 3 semaines que j'attends ma commande, c'est inadmissible.",
  "Génial, encore un colis perdu, bravo...",
];

async function analyser() {
  for (const message of messages) {

    // 2. On demande à l'IA de répondre en JSON
    const reponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-5-5",
        max_tokens: 1000,
        system: `Tu analyses des messages de clients.
Tu réponds UNIQUEMENT avec un objet JSON valide, sans aucun texte autour, au format suivant :
{"categorie": "CONTENT ou MECONTENT ou QUESTION", "priorite": un nombre de 1 à 3, "resume": "résumé en 5 mots maximum"}
La priorité 3 est pour les clients très mécontents, 1 pour les clients contents.`,
        messages: [{ role: "user", content: message }],
      }),
    });

    const data = await reponse.json();
    const blocTexte = data.content && data.content.find(bloc => bloc.type === "text");

    if (!blocTexte) {
      console.log("⚠️ Pas de texte dans la réponse pour : " + message);
      continue;
    }

    // 3. On transforme le texte JSON en objet JavaScript
    try {
      const resultat = JSON.parse(blocTexte.text);

      // 4. On utilise chaque info séparément
      console.log("📩 " + message);
      console.log("   Catégorie : " + resultat.categorie);
      console.log("   Priorité  : " + resultat.priorite);
      console.log("   Résumé    : " + resultat.resume);
      console.log("");
    } catch (erreur) {
      console.log("⚠️ L'IA n'a pas répondu en JSON valide : " + blocTexte.text);
    }
  }

  console.log("✅ Analyse terminée !");
}

analyser();