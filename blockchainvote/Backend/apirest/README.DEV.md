Dev quick start

1. Copier `.env.example` → `.env` et ajuster les valeurs (DB, JWT_SECRET, CORS_ORIGIN)

2. Démarrer MySQL via Docker Compose :

   docker-compose up -d

   (ou lancer un serveur MySQL local et ajuster `.env`)

3. Installer dépendances :

   npm install

4. Lancer le serveur en mode dev :

   npm run dev

Notes:
- Jeton JWT : configurez `JWT_SECRET` dans `.env` (ne pas committer).
- Si vous n'avez pas Docker, vous pouvez exécuter une base MySQL locale et renseigner les variables dans `.env`.
- Pour tests rapides, on peut envisager un fallback SQLite (non activé par défaut).