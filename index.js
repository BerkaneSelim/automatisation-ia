const readline = require("node:readline/promises");

async function traduire() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  while (true) {
    // 1. On pose la question
    const texte = await rl.question("Ton texte (ou tape exit pour quitter) : ");

    // 2. Si l'utilisateur tape exit, on sort de la boucle
    if (texte === "exit") {
      console.log("À bientôt ! 👋");
      break;
    }

    // 3. On envoie le texte à l'IA
    const reponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-5-5",
        max_tokens: 200,
        system: "Tu es un traducteur automatique. Tu réponds uniquement avec la traduction anglaise du texte, sans aucun commentaire, explication ni alternative.",
        messages: [
          { role: "user", content: "Traduis ce message en anglais. Réponds uniquement avec la traduction, sans aucun commentaire ni explication. Voici le message : " + texte },
        ],
      }),
    });

    // 4. On affiche la réponse
    const data = await reponse.json();
    console.log("👉 " + data.content[0].text + "\n");
  }

  rl.close();
}

traduire();