# Automatisation IA avec l'API Claude

Scripts Node.js qui utilisent l'API Claude d'Anthropic pour traiter automatiquement des messages de clients : traduction, classification et analyse structurée en JSON.

Projet réalisé dans le cadre de ma formation de développeur web et mobile, pour apprendre les bases de l'automatisation avec l'intelligence artificielle.

## Fonctionnalités

| Script | Ce qu'il fait |
| --- | --- |
| `index.js` | Traducteur interactif : traduit en anglais chaque texte tapé dans le terminal, en boucle, jusqu'à `exit` |
| `automatique.js` | Classe automatiquement une liste de messages clients : `CONTENT`, `MECONTENT` ou `QUESTION` |
| `analyse-json.js` | Analyse chaque message et renvoie un JSON avec la catégorie, la priorité (1 à 3) et un résumé |

## Technologies

- Node.js (`fetch` natif, `readline`)
- API Claude d'Anthropic (modèle Claude Haiku)
- Variables d'environnement pour sécuriser la clé API

## Installation

1. Cloner le dépôt :

```bash
git clone https://github.com/BerkaneSelim/automatisation-ia.git
cd automatisation-ia
```

2. Créer un fichier `.env` à la racine du projet, avec votre clé API Anthropic :

```
ANTHROPIC_API_KEY=votre-cle-api
```

3. Lancer un script (Node.js 20 ou plus récent) :

```bash
node --env-file=.env index.js
node --env-file=.env automatique.js
node --env-file=.env analyse-json.js
```

## Exemple de résultat

```
📩 Génial, encore un colis perdu, bravo...
   Catégorie : MECONTENT
   Priorité  : 3
   Résumé    : Colis perdu encore une fois
```

L'IA détecte même l'ironie !

## Ce que j'ai appris

- Appeler une API d'IA avec `fetch` (méthode `POST`, headers, body en JSON)
- Sécuriser une clé API avec `.env` et `.gitignore`
- Écrire des consignes précises (prompt utilisateur et prompt système)
- Comprendre les tokens et le paramètre `max_tokens`
- Gérer les réponses où l'IA réfléchit avant de répondre (blocs `thinking`)
- Obtenir des réponses structurées en JSON et les lire avec `JSON.parse`
- Gérer les erreurs avec `try / catch`
- Déboguer une vraie réponse d'API