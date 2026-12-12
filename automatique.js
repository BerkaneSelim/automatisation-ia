// 1. La liste des messages de clients
const messages = [
  "Super produit, livré en 2 jours, je recommande !",
  "Mon colis est arrivé cassé, je suis très déçu.",
  "Est-ce que vous livrez en Belgique ?",
  "Ça fait 3 semaines que j'attends ma commande, c'est inadmissible.",
  "Merci pour votre service client, très réactif !",
  "Génial, encore un colis perdu, bravo...",
  "J'adore vos produits, mais quand arrive ma commande ?",
];

async function analyser() {
  // 2. Pour chaque message de la liste...
  for (const message of messages) {

    // 3. ... on demande à l'IA de l'analyser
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
        system: "Tu analyses des messages de clients. Tu réponds uniquement par un seul mot : CONTENT, MECONTENT ou QUESTION.",
        messages: [{ role: "user", content: message }],
      }),
    });

    const data = await reponse.json();

    // 4. On cherche le bloc de type "text" dans la réponse
    const blocTexte = data.content && data.content.find(bloc => bloc.type === "text");

    // 5. Si on l'a trouvé, on affiche le résultat
    if (blocTexte) {
      console.log(blocTexte.text + " → " + message);
    } else {
      // 6. Sinon, on affiche toute la réponse pour comprendre le problème
      console.log("⚠️ Réponse inattendue pour : " + message);
      console.log(data);
    }
  }

  console.log("\n✅ Tous les messages ont été analysés !");
}

analyser();
