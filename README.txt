DJ versioNé — Fábrica de Hits V2

Cette version contient:
- les 10 étapes du Mode Studio;
- un backend sécurisé;
- un bouton qui appelle OpenAI et affiche directement la chanson;
- la clé API reste côté serveur.

INSTALLATION
1. Installer Node.js 20+.
2. Ouvrir un terminal dans ce dossier.
3. Exécuter: npm install
4. Configurer la variable d'environnement OPENAI_API_KEY sur le serveur.
5. Exécuter: npm start
6. Ouvrir http://localhost:3000

IMPORTANT
Ne mets jamais la clé API dans public/index.html et ne publie jamais un fichier .env.
Pour une utilisation depuis un téléphone partout, cette application devra être déployée sur un hébergeur web avec la variable OPENAI_API_KEY configurée dans les secrets de l'hébergeur.
